import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "./alert";
import { Button } from "./button";
import { Icon } from "./icon";
import { Skeleton } from "./skeleton";

describe("Alert", () => {
  it("is announced with its title, text and action", async () => {
    render(
      <Alert variant="destructive">
        <Icon>error</Icon>
        <AlertTitle>Your payment did not go through</AlertTitle>
        <AlertDescription>Check the number of your card.</AlertDescription>
        <AlertAction>
          <Button variant="ghost">Try again</Button>
        </AlertAction>
      </Alert>,
    );
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Your payment did not go through");
    expect(alert.textContent).toContain("Check the number of your card.");
    expect(alert.contains(screen.getByRole("button", { name: "Try again" }))).toBe(true);
    await expectAccessible();
  });

  it("can be a status, which waits until screen readers are done", () => {
    render(<Alert role="status">Saved</Alert>);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe("Saved");
  });
});

describe("Skeleton", () => {
  it("stands in for content and stays still for people who prefer less motion", async () => {
    const { container } = render(
      <div aria-busy>
        <Skeleton className="size-10 rounded-full" />
      </div>,
    );
    const skeleton = container.querySelector("[data-slot=skeleton]")!;
    expect(skeleton.className).toContain("motion-reduce:animate-none");
    // The class of the caller replaces the default corners.
    expect(skeleton.className).not.toContain("--corner-small");
    await expectAccessible();
  });
});
