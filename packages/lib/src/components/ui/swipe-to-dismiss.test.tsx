import * as React from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { IconButton } from "./icon-button";
import { List, ListItem, ListItemButton, ListItemTrailing } from "./list";
import { SwipeToDismiss, SwipeToDismissAction } from "./swipe-to-dismiss";

const wait = (milliseconds: number) =>
  act(() => new Promise((resolve) => setTimeout(resolve, milliseconds)));

/** Longer than the part of a swipe that tells how fast it is. */
const HOLD = 150;

function Mails({
  onSwipe,
  onOpen,
  removes = true,
  ...props
}: Omit<React.ComponentProps<typeof SwipeToDismiss>, "onSwipe"> & {
  onSwipe?: (name: string, side: "start" | "end") => void;
  onOpen?: () => void;
  removes?: boolean;
}) {
  const [names, setNames] = React.useState(["Ana", "Ben", "Carla"]);
  // Not a function, so this only works when the newest `onSwipe` is called.
  const remove = (name: string) => setNames(names.filter((other) => other !== name));
  return (
    <List>
      {names.map((name) => (
        <SwipeToDismiss
          key={name}
          onSwipe={(side) => {
            onSwipe?.(name, side);
            if (removes && side === "end") remove(name);
          }}
          {...props}
        >
          <SwipeToDismissAction side="start" keepsItem>
            Read
          </SwipeToDismissAction>
          <SwipeToDismissAction side="end" variant="destructive">
            Trash
          </SwipeToDismissAction>
          <ListItem render={<div />}>
            <ListItemButton onClick={onOpen}>{name}</ListItemButton>
            <ListItemTrailing>
              <IconButton aria-label={`Delete ${name}`} onClick={() => remove(name)}>
                x
              </IconButton>
            </ListItemTrailing>
          </ListItem>
        </SwipeToDismiss>
      ))}
    </List>
  );
}

const pointer = { pointerId: 1, isPrimary: true, pointerType: "mouse", button: 0 };

/** Presses the item and moves the pointer to each distance. */
function press(name: string, distances: number[], clientY = 0) {
  const target = screen.getByRole("button", { name });
  const item = target.closest("li")!;
  // jsdom has no layout.
  Object.defineProperty(item, "offsetWidth", { value: 300, configurable: true });
  fireEvent.pointerDown(target, { ...pointer, buttons: 1, clientX: 100, clientY: 0 });
  for (const distance of distances) {
    fireEvent.pointerMove(target, { ...pointer, buttons: 1, clientX: 100 + distance, clientY });
  }
  return { target, item };
}

const release = (target: Element) => fireEvent.pointerUp(target, pointer);

const names = () => screen.getAllByRole("listitem").map((item) => item.textContent);

describe("SwipeToDismiss", () => {
  // Until then, clicks are ignored after a swipe.
  afterEach(() => wait(0));

  it("is an item of the list", async () => {
    render(<Mails />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    await expectAccessible();
  });

  it("calls the action of the side once swiped far enough", async () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} />);
    const { target, item } = press("Ben", [-10, -50]);
    expect(item.dataset.swipe).toBe("end");
    expect(item.hasAttribute("data-armed")).toBe(false);
    fireEvent.pointerMove(target, { ...pointer, buttons: 1, clientX: 20 });
    expect(item.hasAttribute("data-armed")).toBe(true);
    await wait(HOLD);
    release(target);
    await waitFor(() => expect(names()).toHaveLength(2));
    expect(screen.queryByRole("button", { name: "Ben" })).toBeNull();
    expect(onSwipe.mock.calls).toEqual([["Ben", "end"]]);
  });

  it("goes back when released too early", async () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} />);
    const { target, item } = press("Ben", [-10, -40]);
    await wait(HOLD);
    release(target);
    await waitFor(() => expect(item.hasAttribute("data-swipe")).toBe(false));
    expect(onSwipe).not.toHaveBeenCalled();
  });

  it("takes a flick for a swipe, and a flick back for a change of mind", async () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} />);
    const far = press("Ana", [-200]);
    await wait(HOLD);
    fireEvent.pointerMove(far.target, { ...pointer, buttons: 1, clientX: -60 });
    fireEvent.pointerMove(far.target, { ...pointer, buttons: 1, clientX: 0 });
    release(far.target);
    await waitFor(() => expect(far.item.hasAttribute("data-swipe")).toBe(false));
    expect(onSwipe).not.toHaveBeenCalled();

    release(press("Ana", [-30]).target);
    await waitFor(() => expect(onSwipe).toHaveBeenCalledWith("Ana", "end"));
  });

  it("keeps the item after an action that does not remove it", async () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} />);
    const { target, item } = press("Ana", [10, 100]);
    release(target);
    expect(onSwipe.mock.calls).toEqual([["Ana", "start"]]);
    await waitFor(() => expect(item.hasAttribute("data-swipe")).toBe(false));
    expect(names()).toHaveLength(3);
  });

  it("slides back when the item was not removed", async () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} removes={false} />);
    const { target, item } = press("Ana", [-100]);
    release(target);
    await waitFor(() => expect(onSwipe).toHaveBeenCalledOnce());
    await waitFor(() => expect(item.hasAttribute("data-swipe")).toBe(false));
    expect(item.style.height).toBe("");
    expect(item.hasAttribute("data-leaving")).toBe(false);
  });

  it("uses the newest handler for items that are swiped right after each other", async () => {
    render(<Mails />);
    release(press("Ana", [-100]).target);
    release(press("Ben", [-100]).target);
    await waitFor(() => expect(names()).toHaveLength(1));
    expect(screen.getByRole("button", { name: "Carla" })).toBeTruthy();
  });

  it("does not move to a side without an action", () => {
    render(
      <SwipeToDismiss render={<div />} data-testid="item">
        <SwipeToDismissAction side="end">Trash</SwipeToDismissAction>
        <button type="button">Ana</button>
      </SwipeToDismiss>,
    );
    const target = screen.getByRole("button");
    const item = screen.getByTestId("item");
    Object.defineProperty(item, "offsetWidth", { value: 300 });
    fireEvent.pointerDown(target, { ...pointer, buttons: 1, clientX: 0 });
    fireEvent.pointerMove(target, { ...pointer, buttons: 1, clientX: 100 });
    expect(item.style.getPropertyValue("--swipe-offset")).toBe("0px");
    fireEvent.pointerCancel(target, pointer);
  });

  it("works right to left", () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} style={{ direction: "rtl" }} />);
    release(press("Ana", [-100]).target);
    expect(onSwipe.mock.calls).toEqual([["Ana", "start"]]);
  });

  it("leaves scrolling and clicks alone", async () => {
    const onSwipe = vi.fn();
    const onOpen = vi.fn();
    render(<Mails onSwipe={onSwipe} onOpen={onOpen} />);
    const vertical = press("Ana", [20, 100], 200);
    expect(vertical.item.hasAttribute("data-swipe")).toBe(false);
    release(vertical.target);

    const tap = press("Ana", [2]);
    release(tap.target);
    fireEvent.click(tap.target);
    expect(onOpen).toHaveBeenCalledOnce();

    const swipe = press("Ana", [10, 100]);
    release(swipe.target);
    fireEvent.click(swipe.target);
    expect(onOpen).toHaveBeenCalledOnce();

    await wait(0);
    const cancelled = press("Ben", [10, 100]);
    fireEvent.pointerCancel(cancelled.target, pointer);
    await waitFor(() => expect(cancelled.item.hasAttribute("data-swipe")).toBe(false));
    expect(onSwipe).toHaveBeenCalledOnce();
  });

  it("does nothing when disabled", () => {
    const onSwipe = vi.fn();
    render(<Mails onSwipe={onSwipe} disabled />);
    const { target, item } = press("Ana", [10, 100]);
    expect(item.hasAttribute("data-swipe")).toBe(false);
    release(target);
    expect(onSwipe).not.toHaveBeenCalled();
  });

  it("moves the focus to the next item, or the one before the last", async () => {
    const user = userEvent.setup();
    render(<Mails />);
    await user.click(screen.getByRole("button", { name: "Delete Ben" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Carla" }));
    await user.click(screen.getByRole("button", { name: "Delete Carla" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Ana" }));
  });
});
