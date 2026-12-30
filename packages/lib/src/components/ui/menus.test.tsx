import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./context-menu";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./menubar";

describe("ContextMenu", () => {
  function Example({ onCopy }: { onCopy?: () => void }) {
    return (
      <ContextMenu>
        <ContextMenuTrigger>Photo</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuGroup>
            <ContextMenuLabel>Edit</ContextMenuLabel>
            <ContextMenuItem onClick={onCopy}>
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem>
          <ContextMenuRadioGroup defaultValue="small" aria-label="Size">
            <ContextMenuRadioItem value="small">Small</ContextMenuRadioItem>
            <ContextMenuRadioItem value="large">Large</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem>Email</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>
    );
  }

  it("opens with a right click and is accessible", async () => {
    render(<Example />);
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.contextMenu(screen.getByText("Photo"));

    const menu = await screen.findByRole("menu");
    expect(menu.dataset.slot).toBe("context-menu-content");
    expect(screen.getByRole("group", { name: "Edit" })).toBeDefined();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Show grid" }).getAttribute("aria-checked"),
    ).toBe("true");
    expect(screen.getByRole("menuitemradio", { name: "Small" }).getAttribute("aria-checked")).toBe(
      "true",
    );
    await expectAccessible(menu);
  });

  it("runs an item and closes", async () => {
    const user = userEvent.setup();
    const onCopy = vi.fn();
    render(<Example onCopy={onCopy} />);
    fireEvent.contextMenu(screen.getByText("Photo"));
    await user.click(await screen.findByRole("menuitem", { name: /Copy/ }));
    expect(onCopy).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("opens its submenu with the arrow key", async () => {
    const user = userEvent.setup();
    render(<Example />);
    fireEvent.contextMenu(screen.getByText("Photo"));
    await screen.findByRole("menu");
    await user.keyboard("{End}{ArrowRight}");
    const email = await screen.findByRole("menuitem", { name: "Email" });
    await waitFor(() => expect(document.activeElement).toBe(email));
  });
});

describe("Menubar", () => {
  function Example() {
    return (
      <Menubar aria-label="Document">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarLabel>Documents</MenubarLabel>
              <MenubarItem>New</MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>Open recent</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem>Budget</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem defaultChecked>Ruler</MenubarCheckboxItem>
            <MenubarRadioGroup defaultValue="100" aria-label="Zoom">
              <MenubarRadioItem value="100">100%</MenubarRadioItem>
              <MenubarRadioItem value="200">200%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    );
  }

  it("is one tab stop with arrow keys between its menus", async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(screen.getByRole("menubar", { name: "Document" })).toBeDefined();
    await expectAccessible();

    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "File" }));
    await user.keyboard("{ArrowRight}");
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "View" })),
    );
    await user.tab();
    expect(document.activeElement).toBe(document.body);
  });

  it("opens a menu with the keyboard and returns the focus on Escape", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    await user.keyboard("{ArrowDown}");
    const menu = await screen.findByRole("menu");
    expect(menu.dataset.slot).toBe("menubar-content");
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "New" })),
    );
    await expectAccessible(menu);

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "File" })),
    );
  });
});
