import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";

describe("Collapsible", () => {
  it("shows and hides its content with the keyboard, and says which it is", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Collapsible>
        <CollapsibleTrigger render={<Button />}>Details</CollapsibleTrigger>
        <CollapsibleContent className="p-4">Paid with a gift card</CollapsibleContent>
      </Collapsible>,
    );
    const trigger = screen.getByRole("button", { name: "Details" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Paid with a gift card")).toBeNull();
    await expectAccessible(container);

    await user.tab();
    await user.keyboard("{Enter}");
    const content = await screen.findByText("Paid with a gift card");
    expect(content.className).toBe("p-4");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel = document.getElementById(trigger.getAttribute("aria-controls") ?? "");
    expect(panel?.contains(content)).toBe(true);
    await expectAccessible(container);

    await user.keyboard(" ");
    await waitFor(() => expect(screen.queryByText("Paid with a gift card")).toBeNull());
  });
});
