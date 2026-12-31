import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { TopAppBar, TopAppBarActions, TopAppBarTitle } from "./app-bar";
import { DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";
import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import { Overflow, OverflowItem } from "./overflow";
import { Toolbar, ToolbarButton, ToolbarOverflow } from "./toolbar";

const names = ["Archive", "Delete", "Snooze", "Print"];
const button = (name: string) => screen.getByRole("button", { name });
const shown = () => screen.getAllByRole("button").map((element) => element.ariaLabel);

function Actions({
  maxItems,
  items = names,
  width,
  onSelect,
  ...props
}: {
  maxItems?: number;
  items?: string[];
  width?: number;
  onSelect?: (name: string) => void;
  trigger?: React.ReactElement;
}) {
  return (
    <Overflow maxItems={maxItems} {...props}>
      {items.map((name) => (
        <OverflowItem
          key={name}
          menuItem={<DropdownMenuItem onClick={() => onSelect?.(name)}>{name}</DropdownMenuItem>}
        >
          <IconButton aria-label={name} style={{ width }}>
            <Icon>star</Icon>
          </IconButton>
        </OverflowItem>
      ))}
    </Overflow>
  );
}

describe("Overflow", () => {
  it("has no menu when everything fits", async () => {
    render(
      <TopAppBar>
        <TopAppBarTitle>Mail</TopAppBarTitle>
        <TopAppBarActions>
          <Actions maxItems={4} />
        </TopAppBarActions>
      </TopAppBar>,
    );
    expect(shown()).toEqual(names);
    await expectAccessible();
  });

  it("moves actions above the maximum into a menu", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <TopAppBarActions>
        <Actions maxItems={3} onSelect={onSelect} />
      </TopAppBarActions>,
    );
    expect(shown()).toEqual(["Archive", "Delete", "More options"]);

    await user.click(button("More options"));
    const menu = await screen.findByRole("menu");
    const items = within(menu).getAllByRole("menuitem");
    expect(items.map((item) => item.textContent)).toEqual(["Snooze", "Print"]);
    await expectAccessible();
    await user.click(items[1]);
    expect(onSelect).toHaveBeenCalledExactlyOnceWith("Print");
  });

  it("moves actions that do not fit into a menu", () => {
    // jsdom has no layout, but reads the `width: 100%` of the measurement as 100px.
    render(
      <TopAppBarActions>
        <Actions width={30} />
      </TopAppBarActions>,
    );
    expect(shown()).toEqual(["Archive", "Delete", "Snooze", "More options"]);
  });

  it("follows changes to the actions", () => {
    const { rerender } = render(
      <TopAppBarActions>
        <Actions width={30} />
      </TopAppBarActions>,
    );
    rerender(
      <TopAppBarActions>
        <Actions width={30} items={["Edit", "Archive", "Delete"]} />
      </TopAppBarActions>,
    );
    expect(shown()).toEqual(["Edit", "Archive", "Delete"]);
  });

  it("keeps the focus when an action moves", () => {
    const actions = (maxItems: number) => (
      <TopAppBarActions>
        <Actions maxItems={maxItems} />
      </TopAppBarActions>
    );
    const { rerender } = render(actions(4));
    button("Print").focus();
    rerender(actions(2));
    expect(document.activeElement).toBe(button("More options"));
    rerender(actions(4));
    expect(document.activeElement).toBe(button("Delete"));
  });

  it("takes another button for the menu", () => {
    render(
      <TopAppBarActions>
        <Actions
          maxItems={1}
          trigger={
            <DropdownMenuTrigger render={<IconButton aria-label="Mais opções" />}>
              <Icon>more_vert</Icon>
            </DropdownMenuTrigger>
          }
        />
      </TopAppBarActions>,
    );
    expect(shown()).toEqual(["Mais opções"]);
  });
});

describe("ToolbarOverflow", () => {
  it("adds its menu to the arrow key navigation", async () => {
    const user = userEvent.setup();
    render(
      <Toolbar aria-label="Email">
        <ToolbarOverflow maxItems={2}>
          {names.map((name) => (
            <OverflowItem key={name} menuItem={<DropdownMenuItem>{name}</DropdownMenuItem>}>
              <ToolbarButton render={<IconButton aria-label={name} />}>
                <Icon>star</Icon>
              </ToolbarButton>
            </OverflowItem>
          ))}
        </ToolbarOverflow>
      </Toolbar>,
    );
    await user.tab();
    expect(document.activeElement).toBe(button("Archive"));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(button("More options"));
    await user.keyboard("{Enter}");
    expect(await screen.findAllByRole("menuitem")).toHaveLength(3);
    await expectAccessible();
  });
});
