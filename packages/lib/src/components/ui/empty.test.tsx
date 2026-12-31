import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Button } from "./button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./empty";
import { Icon } from "./icon";

describe("Empty", () => {
  it("is read as its text and button, without the icon", async () => {
    const { container } = render(
      <Empty role="status">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Icon>search_off</Icon>
          </EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>
            Try another word or <a href="#all">see all photos</a>.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Clear filters</Button>
        </EmptyContent>
      </Empty>,
    );
    await expectAccessible(container);
    expect(screen.getByRole("status").textContent).toContain("No results");
    expect(screen.getByText("search_off").getAttribute("aria-hidden")).toBe("true");
  });
});
