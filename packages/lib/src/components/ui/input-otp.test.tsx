import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Field, FieldLabel } from "./field";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "./input-otp";

// input-otp looks for the buttons of password managers with this, which jsdom does not have.
beforeAll(() => {
  if (!("elementFromPoint" in document)) {
    Object.assign(document, { elementFromPoint: () => null });
  }
});

describe("InputOTP", () => {
  it("is one labelled input that shows its value in slots", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const { container } = render(
      <Field>
        <FieldLabel htmlFor="code">Code</FieldLabel>
        <InputOTP id="code" maxLength={4} pattern="^\d+$" onComplete={onComplete}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTP>
      </Field>,
    );
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Code" });
    // Phones offer the code from a text message.
    expect(input.autocomplete).toBe("one-time-code");
    const slots = [...container.querySelectorAll("[data-slot=input-otp-slot]")];

    await user.type(input, "12");
    expect(slots.map((slot) => slot.textContent)).toEqual(["1", "2", "", ""]);
    await user.type(input, "x");
    expect(input.value).toBe("12");
    expect(onComplete).not.toHaveBeenCalled();
    await user.type(input, "34");
    expect(onComplete).toHaveBeenCalledWith("1234");
    await expectAccessible();
  });
});
