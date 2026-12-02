import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

// Mock Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }: any) => <img {...props} alt={props.alt ?? ''} />,
}));

// Mock GSAP
jest.mock('gsap', () => ({
  registerPlugin: jest.fn(),
  timeline: jest.fn(() => ({
    from: jest.fn().mockReturnThis(),
  })),
  utils: {
    toArray: jest.fn(() => []),
  },
  to: jest.fn(),
  from: jest.fn(),
}));

jest.mock('@gsap/react', () => ({
  useGSAP: jest.fn(),
}));

jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {},
}));


describe('Home Page', () => {
  it('renders hero section', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { level: 1, name: 'Apps for businesses' });
    expect(heading).toBeInTheDocument();
    expect(
      screen.getByText("Hi, I'm Divine Orji. I build apps that help businesses run smoothly.")
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See featured projects' })).toHaveAttribute('href', '#featured-projects');
  });

  it('renders sections with server-rendered latest articles and featured project links', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 2, name: 'Featured projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Latest articles' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Side Effects in React/i })
    ).toHaveAttribute('href', '/blog/side-effects-in-react-uselayouteffect-vs-useeffect');
    expect(
      screen.getByRole('navigation', { name: 'Featured project case studies' })
    ).toBeInTheDocument();
  });

  it('centralizes landing page hero, section headers, and article cards on mobile', () => {
    render(<Home />);

    const heroHeading = screen.getByRole('heading', { level: 1, name: 'Apps for businesses' });
    const heroTextBlock = heroHeading.parentElement?.parentElement;
    expect(heroTextBlock).toHaveClass('items-center', 'text-center', 'lg:items-start', 'lg:text-left');

    const heroCtaGroup = screen.getByRole('link', { name: 'See featured projects' }).parentElement;
    expect(heroCtaGroup).toHaveClass('justify-center', 'lg:justify-start');

    const aboutMeWrap = screen.getByRole('link', { name: 'ABOUT ME' }).parentElement;
    expect(aboutMeWrap).toHaveClass('inset-x-0', 'flex', 'justify-center', 'lg:inset-x-auto', 'lg:right-4');

    const featuredHeader = screen.getByRole('link', { name: 'VIEW ALL WORK' }).parentElement;
    expect(featuredHeader).toHaveClass('items-center', 'text-center', 'md:flex-row', 'md:text-left');

    const latestHeading = screen.getByRole('heading', { level: 2, name: 'Latest articles' });
    const latestHeader = latestHeading.parentElement?.parentElement;
    expect(latestHeader).toHaveClass('mx-auto', 'text-center', 'md:mx-0', 'md:text-left');

    const firstArticleCard = screen.getByRole('link', { name: /Side Effects in React/i });
    const cardBody = firstArticleCard.querySelector('.text-center');
    expect(cardBody).toHaveClass('items-center', 'text-center', 'md:items-start', 'md:text-left');
  });
});
