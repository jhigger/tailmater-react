import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination";

describe("Breadcrumb", () => {
  it("lists links and marks the current page", async () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/japan" data-router="" />}>Japan</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Kyoto</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: "Kyoto" }).getAttribute("aria-current")).toBe("page");

    // The link of a router keeps the styles.
    const rendered = screen.getByRole("link", { name: "Japan" });
    expect(rendered.hasAttribute("data-router")).toBe(true);
    expect(rendered.dataset.slot).toBe("breadcrumb-link");
    expect(rendered.className).toContain("state-layer");
    await expectAccessible();
  });
});

describe("Pagination", () => {
  it("has links for the pages, without a previous one on the first page", async () => {
    const user = userEvent.setup();
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious aria-disabled />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=1" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="?page=2">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="?page=2" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeDefined();
    // Links and not buttons, so that they open in a new tab too.
    expect(screen.queryByRole("button")).toBeNull();
    const current = screen.getByRole("link", { name: "1" });
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "2" }).hasAttribute("aria-current")).toBe(false);
    expect(screen.getByRole("link", { name: "Go to next page" }).getAttribute("href")).toBe(
      "?page=2",
    );

    // Still a link for screen readers, but the keyboard skips it.
    const previous = screen.getByRole("link", { name: "Go to previous page" });
    expect(previous.getAttribute("aria-disabled")).toBe("true");
    await user.tab();
    expect(document.activeElement).toBe(current);
    await expectAccessible();
  });
});
