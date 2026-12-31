import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderAction,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "./drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { IconButton } from "./icon-button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./sheet";
import { SplitButton, SplitButtonAction, SplitButtonTrigger } from "./split-button";
import { Toaster, toast } from "./toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

describe("Dialog", () => {
  it("is named, traps focus and returns it to the trigger on Escape", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger render={<Button />}>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete file?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Open" });
    await user.click(trigger);

    const dialog = await screen.findByRole("dialog", { name: "Delete file?" });
    const description = document.getElementById(dialog.getAttribute("aria-describedby") ?? "");
    expect(description?.textContent).toBe("This cannot be undone.");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await expectAccessible(dialog);

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("starts with the close button and has an action in the bar when it is full screen", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogContent variant="fullscreen">
          <DialogHeader divider>
            <DialogTitle>New event</DialogTitle>
            <DialogHeaderAction onClick={onSave}>Save</DialogHeaderAction>
          </DialogHeader>
          <DialogDescription>Add the details.</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    const dialog = await screen.findByRole("dialog", { name: "New event" });
    const close = screen.getByRole("button", { name: "Close" });
    const save = screen.getByRole("button", { name: "Save" });
    await waitFor(() => expect(document.activeElement).toBe(close));
    await expectAccessible(dialog);

    await user.tab();
    expect(document.activeElement).toBe(save);
    await user.keyboard("{Enter}");
    expect(onSave).toHaveBeenCalledOnce();

    await user.click(close);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("leaves the action of the bar out of a basic dialog", async () => {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New event</DialogTitle>
            <DialogHeaderAction>Save</DialogHeaderAction>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );
    await screen.findByRole("dialog", { name: "New event" });
    expect(screen.queryByRole("button", { name: "Save" })).toBeNull();
  });

  it("dims a dialog behind the one that opens from it", async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogContent variant="fullscreen">
          <DialogTitle>New event</DialogTitle>
          <AlertDialog>
            <AlertDialogTrigger>Cancel</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Discard this event?</AlertDialogTitle>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep editing</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DialogContent>
      </Dialog>,
    );
    await user.click(await screen.findByRole("button", { name: "Cancel" }));
    const question = await screen.findByRole("alertdialog", { name: "Discard this event?" });
    expect(document.querySelector("[data-slot=alert-dialog-overlay]")).not.toBeNull();
    await expectAccessible(question);

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
    expect(screen.getByRole("dialog", { name: "New event" })).toBeDefined();
  });
});

describe("Sheet", () => {
  it("closes with its labelled close button", async () => {
    const user = userEvent.setup();
    render(
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent side="bottom">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the results.</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    const sheet = await screen.findByRole("dialog", { name: "Filters" });
    await expectAccessible(sheet);
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("Standard sheet", () => {
  function Example(props: { defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) {
    return (
      <Sheet variant="standard" {...props}>
        <SheetTrigger>Filters</SheetTrigger>
        <button>Photo</button>
        <SheetContent>
          <SheetTitle>Filter photos</SheetTitle>
          <SheetDescription>They change right away.</SheetDescription>
          <SheetClose>Done</SheetClose>
        </SheetContent>
        <button>Next page</button>
      </Sheet>
    );
  }
  const focused = () => document.activeElement?.textContent;

  it("takes the focus, stays open while the page is used, and is part of its tab order", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Filters" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.click(trigger);
    const sheet = screen.getByRole("dialog", { name: "Filter photos" });
    expect(document.activeElement).toBe(sheet);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await expectAccessible();

    await user.tab();
    expect(focused()).toBe("Done");
    await user.tab();
    await user.tab();
    expect(focused()).toBe("Next page");

    // Escape belongs to the page while the focus is there.
    await user.click(screen.getByRole("button", { name: "Photo" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBe(sheet);
  });

  it.each(["Done", "Close", "Escape"])("returns the focus after %s", async (way) => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    const trigger = screen.getByRole("button", { name: "Filters" });
    await user.click(trigger);
    if (way === "Escape") await user.keyboard("{Escape}");
    else await user.click(screen.getByRole("button", { name: way }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(trigger);
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it("leaves the focus alone when it is open from the start, and its trigger closes it", async () => {
    const user = userEvent.setup();
    render(<Example defaultOpen />);
    expect(document.activeElement).toBe(document.body);
    await user.click(screen.getByRole("button", { name: "Filters" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});

describe("Drawer", () => {
  function Example(props: React.ComponentProps<typeof Drawer>) {
    return (
      <>
        <Drawer showSwipeHandle {...props}>
          <DrawerTrigger>Open</DrawerTrigger>
          <DrawerContent>
            <DrawerTitle>Share</DrawerTitle>
            <DrawerDescription>Choose who can see this.</DrawerDescription>
          </DrawerContent>
        </Drawer>
        <button type="button">Outside</button>
      </>
    );
  }

  it("closes with its handle", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    const drawer = await screen.findByRole("dialog", { name: "Share" });
    expect(document.querySelector("[data-slot=drawer-overlay]")).not.toBeNull();
    await expectAccessible(drawer);
    await user.click(screen.getByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("goes through its heights before the handle closes it", async () => {
    const user = userEvent.setup();
    const onSnapPointChange = vi.fn();
    render(<Example snapPoints={[0.5, 1]} onSnapPointChange={onSnapPointChange} />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(await screen.findByRole("button", { name: "Expand" }));
    expect(onSnapPointChange.mock.lastCall?.[0]).toBe(1);
    await user.click(await screen.findByRole("button", { name: "Close" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });

  it("leaves the page usable when it is not modal", async () => {
    const user = userEvent.setup();
    render(<Example modal={false} disablePointerDismissal />);
    await user.click(screen.getByRole("button", { name: "Open" }));
    await screen.findByRole("dialog", { name: "Share" });
    expect(document.querySelector("[data-slot=drawer-overlay]")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(screen.getByRole("dialog", { name: "Share" })).toBeDefined();
  });
});

describe("SplitButton", () => {
  it("separates its action from its menu", async () => {
    const user = userEvent.setup();
    const onSend = vi.fn();
    const onSchedule = vi.fn();
    render(
      <SplitButton variant="secondary" size="lg">
        <SplitButtonAction onClick={onSend}>Send</SplitButtonAction>
        <DropdownMenu>
          <SplitButtonTrigger aria-label="More ways to send" />
          <DropdownMenuContent>
            <DropdownMenuItem onClick={onSchedule}>Schedule</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SplitButton>,
    );
    await expectAccessible();
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSend).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).toBeNull();

    await user.tab();
    const trigger = screen.getByRole("button", { name: "More ways to send" });
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    await user.keyboard("{Enter}");
    const menu = await screen.findByRole("menu");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await expectAccessible(menu);
    await user.click(screen.getByRole("menuitem", { name: "Schedule" }));
    expect(onSchedule).toHaveBeenCalledOnce();
    expect(onSend).toHaveBeenCalledOnce();
  });
});

describe("DropdownMenu", () => {
  function Example({ onSelect }: { onSelect?: () => void }) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuItem onClick={onSelect}>Profile</DropdownMenuItem>
            <DropdownMenuItem disabled>Billing</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuCheckboxItem defaultChecked>Compact view</DropdownMenuCheckboxItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  it("is accessible and marks checked items", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    const menu = await screen.findByRole("menu");
    expect(screen.getByRole("group", { name: "Account" })).toBeDefined();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Compact view" }).getAttribute("aria-checked"),
    ).toBe("true");
    await expectAccessible(menu);
  });

  it("can be used with the keyboard alone", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Example onSelect={onSelect} />);
    await user.tab();
    await user.keyboard("{Enter}");
    const profile = await screen.findByRole("menuitem", { name: "Profile" });
    await waitFor(() => expect(document.activeElement).toBe(profile));
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
});

describe("Grouped DropdownMenu", () => {
  it("is accessible, and its submenus follow its color but not its gaps", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Menu</DropdownMenuTrigger>
        <DropdownMenuContent grouped color="vibrant">
          <DropdownMenuRadioGroup defaultValue="date" aria-label="Sort">
            <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Folder</DropdownMenuLabel>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Archive</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await user.click(screen.getByRole("button", { name: "Menu" }));
    const menu = await screen.findByRole("menu");
    await expectAccessible(menu);

    await user.click(screen.getByRole("menuitemradio", { name: "Name" }));
    expect(screen.getByRole("menuitemradio", { name: "Name" }).getAttribute("aria-checked")).toBe(
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "Date" }).getAttribute("aria-checked")).toBe(
      "false",
    );

    await user.click(screen.getByRole("menuitem", { name: "Move to" }));
    const submenu = (await screen.findByRole("menuitem", { name: "Archive" })).closest(
      '[role="menu"]',
    )!;
    expect(submenu.className).toContain("[--menu:var(--tertiary-container)]");
    expect(submenu.className).toContain("bg-(--menu)");
    expect(menu.className).not.toContain("bg-(--menu)");
  });
});

describe("Tooltip", () => {
  it("shows on keyboard focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip>
        <TooltipTrigger render={<IconButton aria-label="Settings" />} />
        <TooltipContent>Settings</TooltipContent>
      </Tooltip>,
    );
    await user.tab();
    expect(await screen.findByText("Settings")).toBeDefined();
    await expectAccessible();
  });
});

describe("Toast", () => {
  function Trigger({ onUndo }: { onUndo: () => void }) {
    return (
      <Button
        onClick={() =>
          toast.add({
            description: "Message archived",
            actionProps: { children: "Undo", onClick: onUndo },
          })
        }
      >
        Archive
      </Button>
    );
  }

  it("announces a message and runs its action", async () => {
    const user = userEvent.setup();
    const onUndo = vi.fn();
    render(
      <Toaster>
        <Trigger onUndo={onUndo} />
      </Toaster>,
    );
    await user.click(screen.getByRole("button", { name: "Archive" }));
    expect((await screen.findAllByText("Message archived")).length).toBeGreaterThan(0);
    expect(document.querySelector("[aria-live]")).not.toBeNull();
    await expectAccessible();
    await user.click(screen.getByText("Undo"));
    expect(onUndo).toHaveBeenCalledTimes(1);
  });
});
