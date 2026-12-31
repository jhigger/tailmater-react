import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { ScrollArea } from "./scroll-area";

describe("ScrollArea", () => {
  it("gives its name to the part that scrolls and takes the focus", async () => {
    const { container } = render(
      <ScrollArea aria-label="Albums" className="h-40">
        <p>Summer</p>
      </ScrollArea>,
    );
    const region = screen.getByRole("region", { name: "Albums" });
    expect(region.getAttribute("data-slot")).toBe("scroll-area-viewport");
    expect(region.textContent).toBe("Summer");
    await expectAccessible(container);
  });

  it("is no region without a name", () => {
    render(<ScrollArea>Summer</ScrollArea>);
    expect(screen.queryByRole("region")).toBeNull();
  });
});
