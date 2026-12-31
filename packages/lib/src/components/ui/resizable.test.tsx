import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "./resizable";

describe("Resizable", () => {
  it("has a named handle that the keyboard can reach", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ResizablePanelGroup>
        <ResizablePanel defaultSize="40%">Messages</ResizablePanel>
        <ResizableHandle withHandle aria-label="Width of the messages" />
        <ResizablePanel>Lunch on Friday</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const handle = screen.getByRole("separator", { name: "Width of the messages" });
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    await user.tab();
    expect(document.activeElement).toBe(handle);
    await expectAccessible(container);
  });

  it("does not take the focus while it is disabled", async () => {
    const user = userEvent.setup();
    render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel>Text</ResizablePanel>
        <ResizableHandle disabled aria-label="Height of the text" />
        <ResizablePanel>Preview</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const handle = screen.getByRole("separator");
    expect(handle.getAttribute("aria-orientation")).toBe("horizontal");
    await user.tab();
    expect(document.activeElement).not.toBe(handle);
  });
});
