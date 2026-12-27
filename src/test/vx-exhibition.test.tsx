import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MimikeExhibition, VXPillarEditorial } from "@/components/VXPillarEditorial";
import { pillars } from "@/lib/pillars";
vi.mock("@tanstack/react-router", () => ({ Link: ({ children, to }: {children: React.ReactNode; to: string}) => <a href={to}>{children}</a> }));
afterEach(cleanup);
describe("VX editorial exhibitions", () => {
  it("browses authentic works without changing their attribution", () => {
    render(<MimikeExhibition/>);
    const gallery=screen.getByRole("region",{name:"Art that connects."});
    expect(within(gallery).getByRole("heading",{name:"We Are Together"})).toBeInTheDocument();
    expect(within(gallery).getByRole("link",{name:"View at Mimike"})).toHaveAttribute("href","https://mimikeart.com/products/we-are-together");
    fireEvent.click(within(gallery).getByRole("button",{name:"Next artwork"}));
    expect(within(gallery).getByRole("heading",{name:"Reflection"})).toBeInTheDocument();
    fireEvent.click(within(gallery).getByRole("button",{name:"Optimism"}));
    expect(within(gallery).getByRole("heading",{name:"Optimism"})).toBeInTheDocument();
    expect(within(gallery).getByRole("link",{name:"View at Mimike"})).toHaveAttribute("href","https://mimikeart.com/products/optimism");
  });
  it("updates focus areas and session proposal links", () => {
    render(<VXPillarEditorial pillar={pillars[0]!}/>);
    fireEvent.click(screen.getByRole("button",{name:"Engineering"}));
    expect(screen.getByRole("heading",{name:"Engineering"})).toBeInTheDocument();
    expect(screen.getByText(/RF communications, drones, semiconductor design/)).toBeInTheDocument();
    expect(screen.getByRole("link",{name:"Propose a session"})).toHaveAttribute("href","mailto:info@vxsummit.com?subject=VX%20programme%20proposal%3A%20Engineering");
  });
});
