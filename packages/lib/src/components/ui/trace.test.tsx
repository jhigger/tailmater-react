import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Spinner } from "./spinner";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace";

describe("Trace", () => {
  it("opens the details of a step", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Trace>
        <TraceCollapsible>
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceTitle>Read 2 files</TraceTitle>
              <TraceDescription>3 s</TraceDescription>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>button.tsx and card.tsx</TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>,
    );
    const trigger = screen.getByRole("button", { name: /Read 2 files\s*3 s/ });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("button.tsx and card.tsx")).toBeNull();
    await user.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    screen.getByText("button.tsx and card.tsx");
    await expectAccessible(container);
  });

  it("hides the icons from screen readers", async () => {
    const { container } = render(
      <Trace>
        <TraceLine status="running">
          <TraceIcon>
            <Spinner />
          </TraceIcon>
          <TraceTitle>Running the tests</TraceTitle>
        </TraceLine>
      </Trace>,
    );
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(container.querySelector("[data-status=running]")?.textContent).toBe("Running the tests");
    await expectAccessible(container);
  });
});
