import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./navigation-menu";

function SiteMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <NavigationMenu aria-label="Site">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink active href="#home" className={navigationMenuTriggerStyle()}>
            Home
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Trips</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink closeOnClick href="#cities" onClick={onNavigate}>
              Cities
            </NavigationMenuLink>
            <NavigationMenuLink href="#beaches">Beaches</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger disabled>Help</NavigationMenuTrigger>
          <NavigationMenuContent>Nothing yet</NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const trigger = () => screen.getByRole("button", { name: "Trips" });

describe("NavigationMenu", () => {
  it("is a named landmark that marks the current page", async () => {
    render(<SiteMenu />);
    expect(screen.getByRole("navigation", { name: "Site" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
    expect(trigger().getAttribute("aria-expanded")).toBe("false");
    await expectAccessible();
  });

  it("opens a panel with links, and closes it after a choice", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<SiteMenu onNavigate={onNavigate} />);
    await user.click(trigger());
    const link = await screen.findByRole("link", { name: "Cities" });
    expect(trigger().getAttribute("aria-expanded")).toBe("true");
    await expectAccessible();

    await user.click(link);
    expect(onNavigate).toHaveBeenCalledOnce();
    await waitFor(() => expect(trigger().getAttribute("aria-expanded")).toBe("false"));
  });

  it("works with the keyboard", async () => {
    const user = userEvent.setup();
    render(<SiteMenu />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: "Home" }));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(trigger());
    await user.keyboard("{ArrowDown}");
    const link = await screen.findByRole("link", { name: "Cities" });
    await user.tab();
    await waitFor(() => expect(document.activeElement).toBe(link));
    await user.keyboard("{Escape}");
    await waitFor(() => expect(trigger().getAttribute("aria-expanded")).toBe("false"));
    await waitFor(() => expect(document.activeElement).toBe(trigger()));
  });

  it("does not open from a disabled trigger", async () => {
    const user = userEvent.setup();
    render(<SiteMenu />);
    await user.click(screen.getByRole("button", { name: "Help" }));
    expect(screen.queryByText("Nothing yet")).toBeNull();
  });
});
