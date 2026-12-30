import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import {
  RichTooltip,
  RichTooltipAction,
  RichTooltipActions,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
} from "./rich-tooltip";

function Permissions({
  name = "Lock",
  onClick,
  onAction,
  ...props
}: {
  name?: string;
  onClick?: () => void;
  onAction?: () => void;
} & React.ComponentProps<typeof RichTooltip>) {
  return (
    <RichTooltip {...props}>
      <RichTooltipTrigger render={<Button />} onClick={onClick}>
        {name}
      </RichTooltipTrigger>
      <RichTooltipContent>
        <RichTooltipTitle>Permissions of {name}</RichTooltipTitle>
        <RichTooltipDescription>Choose who can see this.</RichTooltipDescription>
        <RichTooltipActions>
          <RichTooltipAction onClick={onAction}>Request access</RichTooltipAction>
        </RichTooltipActions>
      </RichTooltipContent>
    </RichTooltip>
  );
}

const button = (name: string) => screen.getByRole("button", { name });

describe("RichTooltip", () => {
  it("opens on focus, and Tab goes to its button and on", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <>
        <Permissions onAction={onAction} />
        <Button>After</Button>
      </>,
    );
    await user.tab();
    const tooltip = await screen.findByRole("tooltip", { name: "Permissions of Lock" });
    expect(document.activeElement).toBe(button("Lock"));
    expect(button("Lock").getAttribute("aria-describedby")).toBe(tooltip.id);
    expect(button("Lock").hasAttribute("aria-expanded")).toBe(false);
    await expectAccessible();

    await user.tab();
    expect(document.activeElement).toBe(button("Request access"));
    await user.keyboard("{Enter}");
    expect(onAction).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    expect(document.activeElement).toBe(button("Lock"));

    await user.tab();
    expect(document.activeElement).toBe(button("After"));
  });

  it("leaves clicks to the button", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Permissions onClick={onClick} />);
    fireEvent.click(button("Lock"));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.queryByRole("tooltip")).toBeNull();
    await user.tab();
    await screen.findByRole("tooltip");
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("opens when a finger holds the button, without a click", async () => {
    const onClick = vi.fn();
    render(<Permissions onClick={onClick} />);
    const touch = { pointerType: "touch", pointerId: 1 };
    fireEvent.pointerDown(button("Lock"), touch);
    fireEvent.pointerUp(button("Lock"), touch);
    fireEvent.click(button("Lock"));
    expect(onClick).toHaveBeenCalledOnce();
    await act(() => new Promise((resolve) => setTimeout(resolve, 600)));
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.pointerDown(button("Lock"), touch);
    expect(await screen.findByRole("tooltip")).toBeDefined();
    fireEvent.pointerUp(button("Lock"), touch);
    fireEvent.click(button("Lock"));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole("tooltip")).toBeDefined();
  });

  it("shows only one at a time", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Permissions name="First" defaultOpen persistent />
        <Permissions name="Second" />
      </>,
    );
    expect(await screen.findByRole("tooltip", { name: "Permissions of First" })).toBeDefined();
    await user.hover(button("Second"));
    expect(await screen.findByRole("tooltip", { name: "Permissions of Second" })).toBeDefined();
    await waitFor(() => expect(screen.getAllByRole("tooltip")).toHaveLength(1));
  });

  it("can be persistent", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Permissions persistent />
        <p>Page</p>
      </>,
    );
    await user.tab();
    await user.hover(button("Lock"));
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(button("Lock").getAttribute("aria-expanded")).toBe("false");

    await user.keyboard("{Enter}");
    const tooltip = await screen.findByRole("tooltip");
    await waitFor(() => expect(document.activeElement).toBe(tooltip));
    await expectAccessible();
    await user.tab();
    expect(document.activeElement).toBe(button("Request access"));

    await user.unhover(button("Lock"));
    expect(screen.getByRole("tooltip")).toBeDefined();
    await user.click(screen.getByText("Page"));
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });
});
