import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PartnerStrip } from "@/components/PartnerStrip";
import { SiteFooter } from "@/components/SiteChrome";

vi.mock("@tanstack/react-router", () => ({ Link: ({ children, to, ...props }: {children: React.ReactNode; to: string; [k: string]: unknown}) => <a href={to} aria-label={props["aria-label"] as string | undefined}>{children}</a>, useRouterState: () => "/" }));

describe("VX partner carousel and footer", () => {
  beforeEach(() => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });
  it("has a single accessible list of every partner with a seamless visual duplicate", () => {
    render(<PartnerStrip/>);
    const reel = screen.getByRole("region", {name: "Partners & sponsors"});
    const list = within(reel).getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(10);
    expect(within(list).getByRole("link", { name: /Twin Insights/ })).toHaveAttribute("href", "https://www.twininsights.ai/");
    expect(within(list).getByRole("link", { name: /Mimike Art/ })).toBeInTheDocument();
    expect(within(list).getByRole("img", { name: "Manchester Metropolitan University" })).toBeInTheDocument();
    fireEvent.click(within(reel).getByRole("button", { name: "Play partner carousel" }));
    expect(within(reel).getByRole("button", { name: "Pause partner carousel" })).toBeInTheDocument();
    fireEvent.click(within(reel).getByRole("button", { name: "Pause partner carousel" }));
    expect(within(reel).getByRole("button", { name: "Play partner carousel" })).toBeInTheDocument();
  });
  it("preserves organisation navigation, social pages, contact and back-to-top", () => {
    const scroll = vi.spyOn(window, "scrollTo");
    render(<SiteFooter/>);
    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", {name:"Disclaimer & legal notice"})).toHaveAttribute("href","/disclaimer");
    expect(within(footer).getByRole("link",{name:"info@vxsummit.com"})).toHaveAttribute("href","mailto:info@vxsummit.com");
    expect(within(within(footer).getByRole("navigation",{name:"VX social pages"})).getAllByRole("link")).toHaveLength(6);
    fireEvent.click(within(footer).getByRole("button",{name:"Back to top"}));
    expect(scroll).toHaveBeenCalledWith({top:0,behavior:"instant"});
  });
});
