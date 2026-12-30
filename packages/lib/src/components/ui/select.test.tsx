import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Field, FieldLabel } from "./field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./select";
import { TextField, TextFieldGroup } from "./text-field";

function Example({
  onValueChange,
  name,
  defaultValue,
  disabled,
  ...trigger
}: Omit<React.ComponentProps<typeof SelectTrigger>, "name" | "defaultValue"> & {
  onValueChange?: (value: string | null) => void;
  name?: string;
  defaultValue?: string;
}) {
  return (
    <Select
      name={name}
      defaultValue={defaultValue}
      disabled={disabled}
      onValueChange={onValueChange}
    >
      <SelectTrigger {...trigger}>
        <SelectValue placeholder="Choose one" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Asia</SelectLabel>
          <SelectItem value="Manila">Manila</SelectItem>
          <SelectItem value="Tokyo">Tokyo</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="Berlin" disabled>
            Berlin
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function describedBy(element: HTMLElement) {
  return document.getElementById(element.getAttribute("aria-describedby") ?? "")?.textContent;
}

describe("Select", () => {
  it("picks an option with the keyboard and returns the focus", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Example label="City" description="You can change it" onValueChange={onValueChange} />);
    const field = screen.getByRole("combobox", { name: "City" });
    expect(describedBy(field)).toBe("You can change it");
    await expectAccessible();

    await user.tab();
    expect(document.activeElement).toBe(field);
    await user.keyboard("{Enter}");
    const list = await screen.findByRole("listbox");
    expect(screen.getByRole("group", { name: "Asia" })).toBeDefined();
    expect(screen.getByRole("option", { name: "Berlin" }).getAttribute("aria-disabled")).toBe(
      "true",
    );
    await expectAccessible(list);

    await user.keyboard("t");
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole("option", { name: "Tokyo" })),
    );
    await user.keyboard("{Enter}");
    expect(onValueChange.mock.calls[0][0]).toBe("Tokyo");
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    expect(field.textContent).toContain("Tokyo");
    expect(document.activeElement).toBe(field);
  });

  it("marks the selected option", async () => {
    const user = userEvent.setup();
    render(<Example label="City" defaultValue="Manila" />);
    await user.click(screen.getByRole("combobox", { name: "City" }));
    const option = await screen.findByRole("option", { name: "Manila" });
    expect(option.getAttribute("aria-selected")).toBe("true");
    expect(option.querySelector("svg")).not.toBeNull();
    expect(screen.getByRole("option", { name: "Tokyo" }).querySelector("svg")).toBeNull();
  });

  it("announces an error in place of the description", async () => {
    render(<Example label="City" description="You can change it" error="Choose a city" />);
    const field = screen.getByRole("combobox", { name: "City" });
    expect(field.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy(field)).toBe("Choose a city");
    expect(screen.queryByText("You can change it")).toBeNull();
    await expectAccessible();
  });

  it("keeps the label of a small one for screen readers", async () => {
    render(<Example label="City" size="sm" />);
    expect(screen.getByRole("combobox", { name: "City" })).toBeDefined();
    expect(screen.getByText("City").className).toContain("sr-only");
    await expectAccessible();
  });

  it("can be named by a field label", async () => {
    render(
      <Field>
        <FieldLabel htmlFor="city">City</FieldLabel>
        <Example id="city" />
      </Field>,
    );
    expect(screen.getByRole("combobox", { name: "City" })).toBeDefined();
    await expectAccessible();
  });

  it("is part of a form", () => {
    const { container } = render(
      <form>
        <Example label="City" name="city" defaultValue="Tokyo" />
      </form>,
    );
    expect(new FormData(container.querySelector("form")!).get("city")).toBe("Tokyo");
  });

  it("connects to the other fields of a group", async () => {
    render(
      <TextFieldGroup aria-label="Address">
        <TextField label="Street" />
        <Example label="City" />
      </TextFieldGroup>,
    );
    const group = screen.getByRole("group", { name: "Address" });
    expect(group.contains(screen.getByRole("combobox", { name: "City" }))).toBe(true);
    await expectAccessible();
  });

  it("can be disabled", async () => {
    const user = userEvent.setup();
    render(<Example label="City" disabled />);
    await user.click(screen.getByRole("combobox", { name: "City" }));
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
