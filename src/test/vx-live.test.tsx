import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { VXCinematicHero, VXPillarJourney, VXDispatches } from "@/components/VXCinematicExperience";

vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));
function media(matches: boolean) {
  return { matches, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList;
}

describe("VX live homepage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(window, "matchMedia").mockImplementation(query => media(query.includes("max-width")));
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
  it("opens on the approved speaker, advances automatically and pauses upon manual selection", () => {
    render(<VXCinematicHero />);
    expect(screen.getByRole("heading", { name: "Oluchi Imoh" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show Oluchi Imoh" })).toHaveAttribute("aria-pressed", "true");
    act(() => { vi.advanceTimersByTime(8500); });
    expect(screen.getByRole("heading", { name: "Nicky Verd" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show Dr. Sunday Ekpo" }));
    expect(screen.getByRole("heading", { name: "Dr. Sunday Ekpo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play speaker rotation" })).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(17000); });
    expect(screen.getByRole("heading", { name: "Dr. Sunday Ekpo" })).toBeInTheDocument();
  });
  it("supports manual programme selection in compact mode", () => {
    render(<VXPillarJourney />);
    fireEvent.click(screen.getByRole("button", { name: "Fashion" }));
    expect(screen.getByRole("button", { name: "Fashion" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Explore Fashion")).toBeInTheDocument();
  });
  it("switches editorial contributions", () => {
    render(<VXDispatches />);
    fireEvent.click(screen.getByRole("button", { name: /Deyrick Allen/ }));
    expect(screen.getByRole("heading", { name: "Deyrick Allen asks: would you trust AI with your home?" })).toBeInTheDocument();
  });
});
