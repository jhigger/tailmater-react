import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { AspectRatio } from "./aspect-ratio";
import { DirectionProvider, useDirection } from "./direction";
import { FieldLabel } from "./field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { Kbd, KbdGroup } from "./kbd";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "./native-select";

describe("NativeSelect", () => {
  it("is a labelled select of the browser", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <>
        <FieldLabel htmlFor="country">Country</FieldLabel>
        <NativeSelect id="country" size="sm" className="w-full">
          <NativeSelectOptGroup label="Asia">
            <NativeSelectOption value="ph">Philippines</NativeSelectOption>
            <NativeSelectOption value="jp">Japan</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </>,
    );
    const select = screen.getByLabelText<HTMLSelectElement>("Country");
    await user.selectOptions(select, "Japan");
    expect(select.value).toBe("jp");
    // The size is the look and not the number of rows that the browser shows.
    expect(select.hasAttribute("size")).toBe(false);
    expect(select.parentElement?.className).toContain("w-full");
    await expectAccessible(container);
  });
});

describe("Kbd", () => {
  it("marks up keys", async () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );
    expect(container.querySelectorAll("kbd kbd")).toHaveLength(2);
    await expectAccessible(container);
  });
});

describe("HoverCard", () => {
  it("opens when its link gets the focus, and closes with Escape", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <HoverCard>
        <HoverCardTrigger href="#ana" delay={0}>
          Ana
        </HoverCardTrigger>
        <HoverCardContent>Takes photos of birds</HoverCardContent>
      </HoverCard>,
    );
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Ana" }));
    const text = await screen.findByText("Takes photos of birds");
    await expectAccessible(container);
    await expectAccessible(text);

    await user.keyboard("{Escape}");
    await expect.poll(() => screen.queryByText("Takes photos of birds")).toBeNull();
  });
});

describe("AspectRatio", () => {
  it("keeps the ratio next to other styles", () => {
    render(
      <AspectRatio ratio={2} style={{ maxWidth: 100 }}>
        Map
      </AspectRatio>,
    );
    const { style } = screen.getByText("Map");
    expect(style.getPropertyValue("--ratio")).toBe("2");
    expect(style.maxWidth).toBe("100px");
  });
});

describe("DirectionProvider", () => {
  it("tells components the direction", () => {
    function Direction() {
      return useDirection();
    }
    render(
      <DirectionProvider direction="rtl">
        <Direction />
      </DirectionProvider>,
    );
    expect(screen.getByText("rtl")).toBeDefined();
  });
});
