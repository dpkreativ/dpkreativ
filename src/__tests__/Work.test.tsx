import { render, screen, within } from "@testing-library/react";
import Work from "@/app/work/work-client";
import WorkProjectPage from "@/app/work/[id]/page";

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }: any) => (
    <img {...props} alt={props.alt ?? ""} />
  ),
}));

jest.mock("gsap", () => ({
  registerPlugin: jest.fn(),
  timeline: jest.fn(() => ({
    from: jest.fn().mockReturnThis(),
  })),
}));

jest.mock("@gsap/react", () => ({
  useGSAP: jest.fn(),
}));

jest.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

describe("Work Page", () => {
  it("renders project cards in the work grid without embedded previews", () => {
    const { container } = render(<Work />);

    expect(container.querySelector(".group\\/minibrowser")).toBeNull();
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.queryByRole("button", { name: /load live preview/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/does not allow embedded previews/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/preview unavailable/i)).not.toBeInTheDocument();

    const crunchiesCard = screen
      .getByRole("heading", { level: 2, name: "Crunchies Online" })
      .closest("article")!;
    const crunchiesLink = within(crunchiesCard).getByRole("link");
    expect(crunchiesLink).toHaveAttribute("href", "/work/crunchies-online");
    expect(crunchiesLink.querySelector("button")).toBeNull();
    expect(within(crunchiesCard).getByText(/view case study/i)).toBeInTheDocument();
    expect(
      within(crunchiesCard).getByText(
        /redesigned online ordering so Crunchies customers could choose delivery or pickup/i,
      ),
    ).toBeInTheDocument();

    const grooovyCard = screen
      .getByRole("heading", { level: 2, name: "Grooovy" })
      .closest("article")!;
    expect(within(grooovyCard).getByRole("link")).toHaveAttribute("href", "/work/grooovy");
    expect(within(grooovyCard).getByText(/view case study/i)).toBeInTheDocument();
  });

  it("passes embeddable to MiniBrowserIframe on the project detail page", async () => {
    const ui = await WorkProjectPage({
      params: Promise.resolve({ id: "grooovy" }),
    });
    const { container } = render(ui);

    expect(screen.queryByTitle("Grooovy Live Site Preview")).not.toBeInTheDocument();
    expect(screen.getByText(/Grooovy does not allow embedded previews/i)).toBeInTheDocument();

    const previewFrame = container.querySelector(".group\\/minibrowser");
    expect(previewFrame).toHaveClass("min-h-[240px]", "sm:min-h-[320px]");
  });

  it("renders mobile-responsive grids, buttons, metrics, and navigation on project detail pages", async () => {
    const ui = await WorkProjectPage({
      params: Promise.resolve({ id: "crunchies-online" }),
    });
    const { container } = render(ui);

    const main = container.querySelector("main");
    expect(main).toHaveClass("min-w-0");

    const outerGrid = main?.querySelector(":scope > div:last-child");
    expect(outerGrid).toHaveClass("grid", "grid-cols-1");

    const visitLink = screen.getByRole("link", { name: /visit project website/i });
    expect(visitLink).toHaveClass(
      "w-full",
      "sm:w-auto",
      "!tracking-widest",
      "!whitespace-normal",
    );
    expect(visitLink.querySelector("button")).toBeNull();

    const timelineCell = screen.getByText("[ TIMELINE ]").closest("div");
    expect(timelineCell).toHaveClass("min-w-0");
    expect(timelineCell?.parentElement).toHaveClass("grid-cols-2", "lg:grid-cols-4", "gap-px");

    const resultsHeading = screen.getByRole("heading", { name: /project results/i });
    const resultsGrid = resultsHeading.closest("section")?.querySelector(":scope > div:last-child");
    expect(resultsGrid).toHaveClass("grid-cols-1");
    expect(resultsGrid).not.toHaveClass("sm:grid-cols-3");

    const prevLink = screen.getByRole("link", { name: /previous case study/i });
    expect(prevLink.querySelector("div")).toHaveClass("flex-col", "lg:flex-row");

    const nextLink = screen.getByRole("link", { name: /next case study/i });
    expect(nextLink).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /more projects/i })).not.toBeInTheDocument();

    const previewFrame = container.querySelector(".group\\/minibrowser");
    expect(previewFrame).toHaveClass("aspect-[3/4]", "sm:aspect-[16/9]", "min-h-[460px]");
    expect(screen.queryByRole("button", { name: /capture/i })).not.toBeInTheDocument();
  });

  it("adapts telemetry strip layout for 3-metric and 1-metric projects", async () => {
    const alchemyUi = await WorkProjectPage({
      params: Promise.resolve({ id: "alchemy-of-code" }),
    });
    const { unmount } = render(alchemyUi);

    expect(screen.getByText("1 Track")).toBeInTheDocument();
    const statusCell = screen.getByText("[ STATUS ]").closest("div");
    expect(statusCell).toHaveClass("col-span-2", "sm:col-span-1");
    expect(statusCell?.parentElement).toHaveClass("grid-cols-2", "sm:grid-cols-3");

    unmount();

    const nomaUi = await WorkProjectPage({
      params: Promise.resolve({ id: "noma" }),
    });
    render(nomaUi);

    const nomaStatusCell = screen.getByText("[ STATUS ]").closest("div");
    expect(nomaStatusCell?.parentElement).toHaveClass("grid-cols-1");
  });
});
