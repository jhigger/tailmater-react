import { render, screen, fireEvent } from "@testing-library/react";
import { afterEach, describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Switch } from "./switch";

describe("Switch", () => {
  // Confirms that the Switch renders properly in the DOM.
  it("renders correctly", async () => {
    render(<Switch aria-label="test-switch" />);
    expect(screen.getByRole("switch", { name: "test-switch" })).toBeDefined();
    await expectAccessible();
  });

  // Verifies the checked/unchecked state change when the switch is used.
  it("toggles state when clicked", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    fireEvent.click(element);
    expect(handleCheckedChange.mock.lastCall?.[0]).toBe(true);
    expect(element.getAttribute("aria-checked")).toBe("true");
  });

  // Guarantees that a disabled switch does not respond to clicks or change value.
  it("ignores toggling when disabled", () => {
    const handleCheckedChange = vi.fn();
    render(<Switch disabled aria-label="test-switch" onCheckedChange={handleCheckedChange} />);
    const element = screen.getByRole("switch");
    expect(element.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(element);
    expect(handleCheckedChange).not.toHaveBeenCalled();
  });

  describe("dragging", () => {
    /** Until then, the switch ignores clicks. */
    const afterDrag = () => new Promise((resolve) => setTimeout(resolve));
    afterEach(afterDrag);

    /** Presses the switch, moves the pointer to each distance, and releases it. */
    function drag(
      element: HTMLElement,
      distances: number[],
      end: "pointerUp" | "pointerCancel" = "pointerUp",
    ) {
      // jsdom has no layout. This leaves 20px for the handle to move, as in the default size.
      Object.defineProperty(element, "clientWidth", { value: 48, configurable: true });
      Object.defineProperty(element, "clientHeight", { value: 28, configurable: true });
      const pointer = { pointerId: 1, isPrimary: true, pointerType: "mouse", button: 0 };
      fireEvent.pointerDown(element, { ...pointer, buttons: 1, clientX: 100 });
      for (const distance of distances) {
        fireEvent.pointerMove(element, { ...pointer, buttons: 1, clientX: 100 + distance });
      }
      fireEvent[end](element, pointer);
    }

    function renderSwitch(props?: React.ComponentProps<typeof Switch>) {
      const onCheckedChange = vi.fn();
      render(<Switch aria-label="Wi-Fi" onCheckedChange={onCheckedChange} {...props} />);
      return { element: screen.getByRole("switch"), onCheckedChange };
    }

    it("turns on and off, and ignores the click of the browser after it", async () => {
      const { element, onCheckedChange } = renderSwitch();
      drag(element, [5, 20]);
      fireEvent.click(element);
      expect(onCheckedChange).toHaveBeenCalledOnce();
      expect(element.getAttribute("aria-checked")).toBe("true");
      expect(element.hasAttribute("data-dragging")).toBe(false);

      await afterDrag();
      drag(element, [-5, -20]);
      expect(element.getAttribute("aria-checked")).toBe("false");
    });

    it("goes back when released before the middle", () => {
      const { element, onCheckedChange } = renderSwitch();
      drag(element, [5, 30, 10]);
      fireEvent.click(element);
      expect(onCheckedChange).not.toHaveBeenCalled();
    });

    it("leaves clicks with an unsteady hand alone", () => {
      const { element, onCheckedChange } = renderSwitch();
      drag(element, [2]);
      fireEvent.click(element);
      expect(onCheckedChange).toHaveBeenCalledOnce();
    });

    it("works right to left", () => {
      const { element } = renderSwitch({ style: { direction: "rtl" } });
      drag(element, [-5, -20]);
      expect(element.getAttribute("aria-checked")).toBe("true");
    });

    it("toggles once inside a label", () => {
      const onCheckedChange = vi.fn();
      render(
        <label>
          <Switch onCheckedChange={onCheckedChange} />
          Bluetooth
        </label>,
      );
      drag(screen.getByRole("switch"), [5, 20]);
      fireEvent.click(screen.getByText("Bluetooth"));
      expect(onCheckedChange).toHaveBeenCalledOnce();
    });

    it.each(["readOnly", "disabled"])("does nothing when %s", (prop) => {
      const { element, onCheckedChange } = renderSwitch({ [prop]: true });
      drag(element, [5, 20]);
      expect(onCheckedChange).not.toHaveBeenCalled();
    });

    it("stops when the browser takes over to scroll", () => {
      const { element, onCheckedChange } = renderSwitch();
      drag(element, [5, 20], "pointerCancel");
      expect(onCheckedChange).not.toHaveBeenCalled();
      expect(element.hasAttribute("data-dragging")).toBe(false);
    });
  });
});
