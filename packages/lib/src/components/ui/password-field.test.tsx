import { Form } from "@base-ui/react/form";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { PasswordField } from "./password-field";

const input = () => screen.getByLabelText<HTMLInputElement>("Password");
const toggle = () => screen.getByRole<HTMLButtonElement>("button", { name: "Show password" });

describe("PasswordField", () => {
  it("shows and hides the password", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Password" description="At least 8 characters" />);
    expect(input().type).toBe("password");
    expect(input().autocomplete).toBe("current-password");
    expect(toggle().getAttribute("aria-pressed")).toBe("false");
    expect(toggle().getAttribute("aria-controls")).toBe(input().id);
    await expectAccessible();

    await user.click(toggle());
    expect(input().type).toBe("text");
    expect(input().autocomplete).toBe("off");
    expect(toggle().getAttribute("aria-pressed")).toBe("true");
    await expectAccessible();

    await user.click(toggle());
    expect(input().type).toBe("password");
  });

  it("keeps the focus and the text while typing", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Password" autoComplete="new-password" />);
    expect(input().autocomplete).toBe("new-password");
    await user.type(input(), "abc");
    await user.click(toggle());
    expect(document.activeElement).toBe(input());
    await user.keyboard("d");
    expect(input().value).toBe("abcd");
  });

  it("hides the password when the form is sent or reset", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form aria-label="Sign in" onSubmit={onSubmit}>
        <PasswordField label="Password" name="password" />
        <button>Sign in</button>
      </form>,
    );
    await user.click(toggle());
    expect(onSubmit).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(onSubmit).toHaveBeenCalledOnce();
    expect(input().type).toBe("password");

    await user.click(toggle());
    fireEvent.reset(screen.getByRole("form"));
    expect(input().type).toBe("password");
  });

  it("can be controlled", async () => {
    const user = userEvent.setup();
    const onRevealedChange = vi.fn();
    render(<PasswordField label="Password" revealed={false} onRevealedChange={onRevealedChange} />);
    await user.click(toggle());
    expect(onRevealedChange).toHaveBeenCalledExactlyOnceWith(true);
    expect(input().type).toBe("password");
  });

  it("disables the button with the field", () => {
    render(<PasswordField label="Password" disabled />);
    expect(input().disabled).toBe(true);
    expect(toggle().disabled || toggle().ariaDisabled === "true").toBe(true);
  });

  it("validates in a form, and translates the button", async () => {
    const user = userEvent.setup();
    const onFormSubmit = vi.fn();
    render(
      <Form onFormSubmit={onFormSubmit}>
        <PasswordField
          label="Wachtwoord"
          toggleLabel="Wachtwoord tonen"
          name="password"
          validate={(value) => (String(value).length < 8 ? "Te kort" : null)}
        />
        <button>Verder</button>
      </Form>,
    );
    const send = screen.getByRole("button", { name: "Verder" });
    const field = screen.getByLabelText("Wachtwoord");
    await user.type(field, "kort");
    await user.click(send);
    expect(await screen.findByText("Te kort")).toBeDefined();
    expect(onFormSubmit).not.toHaveBeenCalled();
    await expectAccessible();

    await user.type(field, " en nu lang");
    await user.click(screen.getByRole("button", { name: "Wachtwoord tonen" }));
    await user.click(send);
    expect(onFormSubmit.mock.lastCall?.[0]).toEqual({ password: "kort en nu lang" });
  });
});
