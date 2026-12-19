import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DestinationCarousel } from "@/components/DestinationCarousel";

const api = vi.hoisted(() => ({
  scrollNext: vi.fn(), scrollPrev: vi.fn(), selectedScrollSnap: () => 0,
  canScrollNext: () => true, canScrollPrev: () => true,
  on: vi.fn(), off: vi.fn(),
}));
vi.mock("embla-carousel-react", () => ({ default: () => [vi.fn(), api] }));

describe("Destination carousel controls", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

  it("advances automatically and stops when paused", () => {
    render(<DestinationCarousel />);
    act(() => { vi.advanceTimersByTime(5000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
    fireEvent.focus(screen.getByRole("button", { name: "Pause carousel" }));
    fireEvent.click(screen.getByRole("button", { name: "Pause carousel" }));
    expect(screen.getByRole("button", { name: "Play carousel" })).toBeVisible();
    act(() => { vi.advanceTimersByTime(10000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
  it("manual navigation stops automatic movement", () => {
    render(<DestinationCarousel />);
    fireEvent.click(screen.getByRole("button", { name: "Next destination" }));
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Play carousel" })).toBeVisible();
  });
  it("does not start automatically for reduced motion", () => {
    vi.mocked(window.matchMedia).mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<DestinationCarousel />);
    expect(screen.getByRole("button", { name: "Play carousel" })).toBeVisible();
    act(() => { vi.advanceTimersByTime(10000); });
    expect(api.scrollNext).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play carousel" }));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(api.scrollNext).toHaveBeenCalledTimes(1);
  });
});