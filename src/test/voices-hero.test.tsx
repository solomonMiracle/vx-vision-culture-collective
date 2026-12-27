import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { VoicesHero } from "@/components/VoicesHero";

const api = vi.hoisted(() => ({
  scrollNext: vi.fn(), scrollPrev: vi.fn(), selectedScrollSnap: () => 0,
  canScrollNext: () => true, canScrollPrev: () => true,
  on: vi.fn(), off: vi.fn(),
}));
vi.mock("embla-carousel-react", () => ({ default: () => [vi.fn(), api] }));
vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));

describe("Opening voice carousel", () => {
  beforeEach(() => {
    vi.useFakeTimers(); vi.clearAllMocks();
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
  it("advances every eight seconds without a playback button and stops on previous navigation", () => {
    render(<VoicesHero />);
    act(() => { vi.advanceTimersByTime(8000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: /play|pause/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Previous VX voice" }));
    expect(api.scrollPrev).toHaveBeenCalledTimes(1);
    act(() => { vi.advanceTimersByTime(16000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
  it("the opening variant retains a visible speaker showcase and offers explicit playback controls", () => {
    render(<VoicesHero opening />);
    expect(screen.getByRole("heading", { name: "Voices of VX" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pause speaker rotation" }));
    act(() => { vi.advanceTimersByTime(16000); });
    expect(api.scrollNext).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play speaker rotation" }));
    act(() => { vi.advanceTimersByTime(8000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
  it("manual navigation stops automatic advancement", () => {
    render(<VoicesHero />);
    fireEvent.click(screen.getByRole("button", { name: "Next VX voice" }));
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
    act(() => { vi.advanceTimersByTime(16000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
  it("starts stationary with reduced motion and allows manual navigation", () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<VoicesHero />);
    act(() => { vi.advanceTimersByTime(16000); });
    expect(api.scrollNext).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Next VX voice" }));
    act(() => { vi.advanceTimersByTime(8000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
});