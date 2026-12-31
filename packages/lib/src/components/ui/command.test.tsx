import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./command";
import { Icon } from "./icon";

function Commands({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <Command label="Commands">
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>No commands found</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={onSelect}>
            <Icon>mail</Icon>
            Compose
          </CommandItem>
          <CommandItem disabled>Undo</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={onSelect}>
            Profile
            <CommandShortcut>P</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

const optionNames = () => screen.queryAllByRole("option").map((option) => option.textContent);

describe("Command", () => {
  it("only scrolls the page while it is used", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    render(<Commands />);
    expect(screen.getByRole("option", { selected: true }).textContent).toContain("Compose");
    expect(scrollIntoView).not.toHaveBeenCalled();

    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}");
    expect(scrollIntoView.mock.contexts).toContain(screen.getByRole("option", { name: /Profile/ }));
    scrollIntoView.mockRestore();
  });

  it("filters and runs commands with the keyboard", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Commands onSelect={onSelect} />);
    const input = screen.getByRole("combobox", { name: "Commands" });
    expect(screen.getByRole("group", { name: "Settings" })).toBeDefined();
    await expectAccessible();

    // Skips the disabled command.
    await user.click(input);
    await user.keyboard("{ArrowDown}");
    const profile = screen.getByRole("option", { name: /Profile/ });
    expect(profile.getAttribute("aria-selected")).toBe("true");
    expect(input.getAttribute("aria-activedescendant")).toBe(profile.id);

    await user.keyboard("comp");
    expect(optionNames()).toEqual(["mailCompose"]);
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledWith("Compose");
  });

  it("does not find commands by the name of their icon", async () => {
    const user = userEvent.setup();
    render(<Commands />);
    await user.type(screen.getByRole("combobox"), "mail");
    expect(optionNames()).toEqual([]);
  });

  it("announces that nothing was found", async () => {
    const user = userEvent.setup();
    render(<Commands />);
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("");

    await user.type(screen.getByRole("combobox"), "xyz");
    expect(status.textContent).toBe("No commands found");
    await expectAccessible();

    await user.clear(screen.getByRole("combobox"));
    expect(status.textContent).toBe("");
  });

  it("opens in a dialog with the focus in the input", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    await act(async () => {
      render(
        <CommandDialog open onOpenChange={onOpenChange} title="Commands" backLabel="Close commands">
          <Commands />
        </CommandDialog>,
      );
    });
    expect(screen.getByRole("dialog", { name: "Commands" })).toBeDefined();
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("combobox")));
    await expectAccessible();

    await user.click(screen.getByRole("button", { name: "Close commands" }));
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(false);
  });
});
