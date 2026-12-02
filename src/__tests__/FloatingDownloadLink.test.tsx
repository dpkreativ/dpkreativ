import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import FloatingDownloadLink from "@/components/floating-download-link";

function createRect({
  top,
  left = 24,
  width = 190,
  height = 40,
  bottom = top + height,
}: {
  top: number;
  left?: number;
  width?: number;
  height?: number;
  bottom?: number;
}): DOMRect {
  return {
    top,
    left,
    width,
    height,
    bottom,
    right: left + width,
    x: left,
    y: top,
    toJSON: () => ({}),
  };
}

describe("FloatingDownloadLink", () => {
  beforeEach(() => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      writable: true,
      value: 1280,
    });
  });

  it("stays inline initially and pins to the top sticky position when scrolled past", () => {
    render(
      <main>
        <FloatingDownloadLink
          href="/api/cv"
          downloadName="divine-orji-cv.pdf"
          label="Download CV (PDF)"
        />
      </main>,
    );

    const link = screen.getByRole("link", { name: /download cv \(pdf\)/i });
    const anchor = link.parentElement as HTMLDivElement;
    const main = anchor.closest("main") as HTMLElement;

    let anchorTop = 240;
    let mainBottom = 2000;

    jest
      .spyOn(anchor, "getBoundingClientRect")
      .mockImplementation(() => createRect({ top: anchorTop, left: 48, width: 196, height: 40 }));
    jest
      .spyOn(link, "getBoundingClientRect")
      .mockImplementation(() => createRect({ top: anchorTop, left: 48, width: 196, height: 40 }));
    jest
      .spyOn(main, "getBoundingClientRect")
      .mockImplementation(() => createRect({ top: 0, left: 0, width: 1280, height: 2000, bottom: mainBottom }));

    fireEvent.scroll(window);

    expect(screen.getAllByRole("link", { name: /download cv \(pdf\)/i })).toHaveLength(1);
    expect(link).not.toHaveClass("fixed");
    expect(link).toHaveAttribute("download", "divine-orji-cv.pdf");

    // Scroll past the md:top-28 (112px) threshold
    anchorTop = 90;
    fireEvent.scroll(window);

    expect(screen.getAllByRole("link", { name: /download cv \(pdf\)/i })).toHaveLength(1);
    expect(link).toHaveClass("fixed", "top-24", "md:top-28", "z-40");
    expect(link).not.toHaveClass("bottom-6", "md:bottom-8");
    expect(link).toHaveStyle({ left: "48px" });
    expect(anchor).toHaveStyle({ width: "196px", height: "40px" });

    // Approach the bottom of <main> so the button stops before the footer
    mainBottom = 120;
    fireEvent.scroll(window);
    expect(link).toHaveStyle({ left: "48px", top: "80px" });

    // Scroll back up above the threshold
    anchorTop = 200;
    mainBottom = 2000;
    fireEvent.scroll(window);

    expect(link).not.toHaveClass("fixed");
    expect(anchor.style.width).toBe("");
    expect(anchor.style.height).toBe("");
  });
});
