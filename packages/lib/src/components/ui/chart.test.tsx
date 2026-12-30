import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Bar, BarChart, Pie, PieChart, XAxis } from "recharts";
import { afterEach, beforeEach, describe, it, expect, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "./chart";

const data = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 1305, mobile: 200 },
];

const config = {
  desktop: { label: "Desktop", color: "var(--chart-1)" },
  mobile: { label: "Mobile", theme: { light: "#008f95", dark: "#0a938f" } },
} satisfies ChartConfig;

describe("Chart", () => {
  // jsdom has no layout, so the chart would be measured as empty. Without this API, Recharts
  // keeps the size it starts with.
  beforeEach(() => {
    vi.stubGlobal("ResizeObserver", undefined);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function Example() {
    return (
      <ChartContainer id="visitors" config={config}>
        <BarChart data={data} aria-label="Visitors per month">
          <XAxis dataKey="month" />
          <ChartTooltip isAnimationActive={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false} />
          <Bar dataKey="mobile" fill="var(--color-mobile)" isAnimationActive={false} />
        </BarChart>
      </ChartContainer>
    );
  }

  it("is named, has a legend and gives each series its color", async () => {
    const { container } = render(<Example />);
    expect(screen.getByRole("application", { name: "Visitors per month" })).toBeDefined();

    const legend = container.querySelector<HTMLElement>("[data-slot=chart-legend-content]")!;
    expect(within(legend).getByText("Desktop")).toBeDefined();
    expect(within(legend).getByText("Mobile")).toBeDefined();

    const [light, dark] = container.querySelector("style")!.textContent.split(".dark");
    expect(light).toContain("--color-desktop: var(--chart-1);");
    expect(light).toContain("--color-mobile: #008f95;");
    expect(dark).toContain("--color-mobile: #0a938f;");
    await expectAccessible();
  });

  it("announces the values while the arrow keys move through it", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("application"));
    await user.keyboard("{ArrowRight}");

    const tooltip = await screen.findByRole("status");
    await waitFor(() => expect(tooltip.textContent).toContain("February"));
    expect(tooltip.textContent).toContain(`Desktop${(1305).toLocaleString()}`);
    expect(tooltip.textContent).toContain("Mobile200");
    await expectAccessible();
  });

  it("names the slices of a pie", async () => {
    const { container } = render(
      <ChartContainer config={config}>
        <PieChart aria-label="Devices">
          <ChartLegend content={<ChartLegendContent nameKey="device" />} />
          <Pie
            data={[
              { device: "desktop", share: 70 },
              { device: "mobile", share: 30 },
            ]}
            dataKey="share"
            nameKey="device"
            isAnimationActive={false}
          />
        </PieChart>
      </ChartContainer>,
    );
    await waitFor(() =>
      expect(container.querySelector("[data-slot=chart-legend-content]")?.textContent).toBe(
        "DesktopMobile",
      ),
    );
  });

  it("explains that its parts need a container", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ChartTooltipContent />)).toThrow("within a <ChartContainer />");
  });
});
