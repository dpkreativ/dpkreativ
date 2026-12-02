import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '@/components/header';
import '@testing-library/jest-dom';

// Mock GSAP
jest.mock('gsap', () => ({
  timeline: () => ({
    to: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
    set: jest.fn().mockReturnThis(),
    play: jest.fn().mockReturnThis(),
    reverse: jest.fn().mockReturnThis(),
    pause: jest.fn().mockReturnThis(),
  }),
  to: jest.fn(),
  set: jest.fn(),
  registerPlugin: jest.fn(),
}));

jest.mock('@gsap/react', () => ({
  useGSAP: (callback: any) => callback(),
}));

// Mock theme provider
jest.mock('@/components/theme-provider', () => ({
  useTheme: () => ({ theme: 'light', setTheme: jest.fn() }),
}));

// Mock Next/Image and Link
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img alt={props.alt ?? ''} {...props} />,
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => <a href={href} {...props}>{children}</a>,
}));

describe('Header', () => {
  beforeAll(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
  });

  it('renders logo and menu button', () => {
    render(<Header />);
    // The button has aria-label="Toggle menu"
    expect(screen.getByRole('button', { name: /Toggle menu/i })).toBeInTheDocument();
    expect(screen.getByAltText(/Divine's logo/i)).toBeInTheDocument();
  });

  it('contains navigation links in alphabetical order without Home or Contact', () => {
    const { container } = render(<Header />);
    // Links are always in DOM now, just hidden.
    const navLinks = Array.from(container.querySelectorAll('nav a')).map(link => link.textContent);
    expect(navLinks).toEqual(['About', 'Blog', 'Work']);

    const links = screen.getAllByRole('link');
    expect(links.some(link => link.textContent === 'Home')).toBeFalsy();
    // Contact nav link is removed in favor of GET IN TOUCH CTA
    expect(links.some(link => link.textContent === 'Contact')).toBeFalsy();
    expect(links.some(link => link.getAttribute('href') === '/contact')).toBeTruthy();
  });

  it('positions logo on the left, nav links on the right, and mobile menu button on the far right', () => {
    const { container } = render(<Header />);
    const headerRow = container.querySelector('header > div');
    expect(headerRow).not.toBeNull();

    const sections = Array.from(headerRow!.children);
    expect(sections).toHaveLength(2);

    const [leftSection, rightSection] = sections;
    const logo = screen.getByAltText(/Divine's logo/i);
    const nav = container.querySelector('nav');
    const themeToggle = screen.getByRole('button', { name: /Toggle dark mode/i });
    const menuButton = screen.getByRole('button', { name: /Toggle menu/i });

    expect(leftSection).toContainElement(logo);
    expect(rightSection).toContainElement(nav);
    expect(rightSection).toContainElement(themeToggle);
    expect(rightSection).toContainElement(menuButton);

    // Logo comes before nav, nav comes before theme toggle, and mobile menu button is last (far right)
    expect(logo.compareDocumentPosition(nav!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(nav!.compareDocumentPosition(themeToggle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(themeToggle.compareDocumentPosition(menuButton) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('centers the navigation and connect content inside the hamburger menu drawer', () => {
    render(<Header />);

    fireEvent.click(screen.getByRole('button', { name: /Toggle menu/i }));

    const mobileNav = screen.getByRole('navigation', { name: /Mobile navigation/i });
    expect(mobileNav).toHaveClass('flex-1', 'items-center', 'justify-center', 'text-center');

    const connectHeading = screen.getByText('Connect');
    expect(connectHeading).toHaveClass('text-center');
    expect(connectHeading.parentElement).toHaveClass('flex', 'flex-col', 'items-center', 'text-center');

    const socialsContainer = connectHeading.nextElementSibling;
    expect(socialsContainer).toHaveClass('justify-center', 'px-0');
    expect(socialsContainer).not.toHaveClass('px-5');
  });
});
