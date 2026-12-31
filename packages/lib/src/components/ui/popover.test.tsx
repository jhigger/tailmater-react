import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";
import { TextField } from "./text-field";

function SizePopover() {
  return (
    <>
      <Popover>
        <PopoverTrigger render={<Button />}>Size</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Size of the photo</PopoverTitle>
            <PopoverDescription>In pixels.</PopoverDescription>
          </PopoverHeader>
          <TextField label="Width" />
          <PopoverClose render={<Button variant="ghost" />}>Done</PopoverClose>
        </PopoverContent>
      </Popover>
      <button>Next</button>
    </>
  );
}

describe("Popover", () => {
  it("is named and described, and moves the focus inside", async () => {
    const user = userEvent.setup();
    const { container } = render(<SizePopover />);
    const trigger = screen.getByRole("button", { name: "Size" });
    await expectAccessible(container);

    await user.click(trigger);
    const popover = await screen.findByRole("dialog", { name: "Size of the photo" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(
      document.getElementById(popover.getAttribute("aria-describedby") ?? "")?.textContent,
    ).toBe("In pixels.");
    await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText("Width")));
    await expectAccessible(popover);
  });

  it("closes with Escape and gives the focus back", async () => {
    const user = userEvent.setup();
    render(<SizePopover />);
    const trigger = screen.getByRole("button", { name: "Size" });
    await user.click(trigger);
    await screen.findByRole("dialog");

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("closes with a PopoverClose and with a click outside", async () => {
    const user = userEvent.setup();
    render(<SizePopover />);
    const trigger = screen.getByRole("button", { name: "Size" });
    await user.click(trigger);
    await user.click(await screen.findByRole("button", { name: "Done" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await user.click(trigger);
    await screen.findByRole("dialog");
    await user.click(document.body);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
