import { Form } from "@base-ui/react/form";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { NumberField } from "./number-field";

const input = (name = "Guests") => screen.getByRole<HTMLInputElement>("textbox", { name });
const button = (name: string) => screen.getByRole("button", { name });

describe("NumberField", () => {
  it("links its label and description, and names its buttons", async () => {
    render(<NumberField label="Guests" description="Up to 8" defaultValue={2} />);
    expect(input().value).toBe("2");
    const descriptions = input().getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(descriptions.map((id) => document.getElementById(id)?.textContent)).toContain("Up to 8");
    expect(button("Decrease").getAttribute("aria-controls")).toBe(input().id);
    expect(button("Increase")).toBeDefined();
    await expectAccessible();
  });

  it("changes with its buttons, up to the limits", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberField label="Guests" defaultValue={2} min={1} max={3} onValueChange={onValueChange} />,
    );
    await user.click(button("Increase"));
    expect(onValueChange.mock.lastCall?.[0]).toBe(3);
    expect(button("Increase").getAttribute("aria-disabled")).toBe("true");
    await user.click(button("Increase"));
    expect(input().value).toBe("3");
    await user.click(button("Decrease"));
    await user.click(button("Decrease"));
    expect(input().value).toBe("1");
    expect(button("Decrease").getAttribute("aria-disabled")).toBe("true");
  });

  it("is one Tab stop with arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <>
        <NumberField label="Guests" defaultValue={2} step={2} largeStep={20} />
        <button>After</button>
      </>,
    );
    await user.tab();
    expect(document.activeElement).toBe(input());
    await user.keyboard("{ArrowUp}");
    expect(input().value).toBe("4");
    await user.keyboard("{Shift>}{ArrowUp}{/Shift}{ArrowDown}");
    expect(input().value).toBe("22");
    await user.tab();
    expect(document.activeElement).toBe(button("After"));
  });

  it("formats the number, and ignores letters", async () => {
    const user = userEvent.setup();
    render(
      <NumberField
        label="Budget"
        locale="en-US"
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />,
    );
    await user.type(input("Budget"), "12x50");
    await user.tab();
    expect(input("Budget").value).toBe("$1,250");
  });

  it("sends its number with a form, and shows errors", async () => {
    const user = userEvent.setup();
    const onFormSubmit = vi.fn();
    render(
      <Form onFormSubmit={onFormSubmit}>
        <NumberField
          label="Guests"
          name="guests"
          defaultValue={1}
          validate={(value) => ((value as number) % 2 ? "Bring someone" : null)}
        />
        <button>Book</button>
      </Form>,
    );
    await user.click(button("Book"));
    expect(await screen.findByText("Bring someone")).toBeDefined();
    expect(input().getAttribute("aria-invalid")).toBe("true");
    await expectAccessible();

    await user.click(button("Increase"));
    await user.click(button("Book"));
    expect(onFormSubmit.mock.lastCall?.[0]).toEqual({ guests: 2 });
  });

  it("can be disabled or read-only, and translated", async () => {
    const user = userEvent.setup();
    const props = { label: "Gäste", decrementLabel: "Weniger", incrementLabel: "Mehr" };
    const { rerender } = render(<NumberField {...props} defaultValue={2} disabled />);
    expect(input("Gäste").disabled).toBe(true);
    expect(button("Weniger").getAttribute("aria-disabled")).toBe("true");
    rerender(<NumberField {...props} defaultValue={2} readOnly />);
    await user.click(button("Mehr"));
    await user.type(input("Gäste"), "5{ArrowUp}");
    expect(input("Gäste").value).toBe("2");
  });
});
