import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Field, FieldLabel } from "./field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";

describe("InputGroup", () => {
  it("is a labelled input with text and a button beside it", async () => {
    const onCopy = vi.fn();
    const user = userEvent.setup();
    const { container } = render(
      <Field>
        <FieldLabel htmlFor="website">Website</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id="website" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon" aria-label="Copy" onClick={onCopy}>
              <svg />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>,
    );
    await expectAccessible(container);

    await user.type(screen.getByLabelText("Website"), "example.com");
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(onCopy).toHaveBeenCalledOnce();
    // A button in the group keeps the focus.
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Copy" }));
  });

  it("focuses the control when people press the text beside it", async () => {
    const user = userEvent.setup();
    render(
      <InputGroup>
        <InputGroupTextarea aria-label="Message" />
        <InputGroupAddon align="block-end">
          <InputGroupText>120 characters left</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );
    await user.click(screen.getByText("120 characters left"));
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Message" }));
  });

  it("does not submit a form with its buttons unless they say so", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    const user = userEvent.setup();
    render(
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupInput aria-label="Message" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Clear</InputGroupButton>
            <InputGroupButton type="submit">Send</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>,
    );
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(onSubmit).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });
});
