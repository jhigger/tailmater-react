import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselItemContent,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

/** Width of the carousel without its padding. */
const width = 608;

function Photos({
  count = 8,
  onOpen,
  ...props
}: { count?: number; onOpen?: (index: number) => void } & React.ComponentProps<typeof Carousel>) {
  return (
    <>
      <a href="#before">Before</a>
      <Carousel aria-label="Photos" {...props}>
        <CarouselContent>
          {Array.from({ length: count }, (_, index) => (
            <CarouselItem key={index}>
              <CarouselItemContent
                render={<button type="button" />}
                onClick={() => onOpen?.(index + 1)}
              >
                Photo {index + 1}
              </CarouselItemContent>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </>
  );
}

function getSizes() {
  return screen
    .getAllByRole("group")
    .map((item) => Math.round(parseFloat(item.style.getPropertyValue("--carousel-visible-size"))));
}

let reducedMotion = false;

beforeEach(() => {
  reducedMotion = false;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: reducedMotion,
    addEventListener() {},
    removeEventListener() {},
  }));

  // jsdom has no layout, so this places the items next to each other.
  const isItem = (element: HTMLElement) => element.dataset.slot === "carousel-item";
  const getItemSize = (item: HTMLElement) =>
    parseFloat(item.parentElement!.style.getPropertyValue("--carousel-item-size")) || width + 8;
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function (
    this: HTMLElement,
  ) {
    return isItem(this) ? getItemSize(this) : width + 8;
  });
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(function (
    this: HTMLElement,
  ) {
    return isItem(this)
      ? Array.from(this.parentElement!.children).indexOf(this) * getItemSize(this)
      : 0;
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Carousel", () => {
  it("tells the position and the number of items", async () => {
    render(<Photos />);

    expect(screen.getByRole("region", { name: "Photos" })).toBeTruthy();
    expect(screen.getAllByRole("group")).toHaveLength(8);
    expect(screen.getByRole("group", { name: "3 of 8" }).textContent).toBe("Photo 3");
    await expectAccessible();
  });

  it.each([
    ["multi-browse", [193, 193, 142, 56, 0, 0, 0, 0]],
    ["hero", [560, 40, 0, 0, 0, 0, 0, 0]],
    ["center-aligned-hero", [512, 40, 40, 0, 0, 0, 0, 0]],
  ] as const)("fills the width with a %s layout", (layout, sizes) => {
    render(<Photos layout={layout} />);

    expect(getSizes()).toEqual(sizes);
  });

  it("makes the last item large at the end", async () => {
    let api: CarouselApi;
    render(<Photos layout="multi-browse" setApi={(value) => (api = value)} />);

    act(() => api!.scrollTo(6, true));
    await waitFor(() => expect(getSizes()).toEqual([0, 0, 0, 0, 56, 142, 193, 193]));
  });

  it("shows more large items of a preferred size", () => {
    render(<Photos layout="hero" itemSize={180} />);

    expect(getSizes()).toEqual([180, 180, 180, 44, 0, 0, 0, 0]);
  });

  it("leaves out the small item when there are not enough items", () => {
    render(<Photos layout="multi-browse" count={3} />);

    expect(getSizes().every((size) => size > 100)).toBe(true);
  });

  it("keeps the same size for all items with reduced motion", () => {
    reducedMotion = true;
    render(<Photos layout="multi-browse" />);

    expect(getSizes().every(Number.isNaN)).toBe(true);
  });

  it("moves between the items with the arrow keys and leaves with up and down", async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    render(<Photos layout="hero" onOpen={onOpen} />);

    await user.tab();
    await user.tab();
    expect(document.activeElement?.textContent).toBe("Photo 1");
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(document.activeElement?.textContent).toBe("Photo 3");
    await waitFor(() => expect(getSizes()[2]).toBeGreaterThan(550), { timeout: 3000 });
    await user.keyboard("{Enter}");
    expect(onOpen).toHaveBeenCalledWith(3);

    await user.keyboard("{ArrowLeft}");
    expect(document.activeElement?.textContent).toBe("Photo 2");
    await user.keyboard("{ArrowDown}");
    expect(document.activeElement?.textContent).toBe("Previous slide");
    screen.getByRole("button", { name: "Photo 2" }).focus();
    await user.keyboard("{ArrowUp}");
    expect(document.activeElement?.textContent).toBe("Before");
  });

  it("scrolls with buttons, which keep the focus at the ends", async () => {
    const user = userEvent.setup();
    render(<Photos layout="hero" count={2} />);
    const next = screen.getByRole("button", { name: "Next slide" });

    expect(
      screen.getByRole("button", { name: "Previous slide" }).getAttribute("aria-disabled"),
    ).toBe("true");
    await user.click(next);
    expect(next.getAttribute("aria-disabled")).toBe("true");
    expect(document.activeElement).toBe(next);
  });
});
