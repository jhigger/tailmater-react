import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Meter, MeterLabel, MeterValue } from "./meter";

describe("Meter", () => {
  it("is a named measurement with a value", async () => {
    render(
      <Meter value={60}>
        <MeterLabel>Storage used</MeterLabel>
        <MeterValue />
      </Meter>,
    );
    const meter = screen.getByRole("meter", { name: "Storage used" });
    expect(meter.getAttribute("aria-valuenow")).toBe("60");
    expect(meter.getAttribute("aria-valuetext")).toBe("60%");
    expect(screen.getByText("60%")).toBeTruthy();
    expect(screen.queryByRole("progressbar")).toBeNull();
    await expectAccessible();
  });

  it("follows its range and format", async () => {
    render(
      <Meter
        aria-label="Storage used"
        variant="destructive"
        locale="en"
        min={0}
        max={16}
        value={12}
        format={{ style: "unit", unit: "gigabyte" }}
      >
        <MeterValue>{(formatted) => `${formatted} of 16 GB`}</MeterValue>
      </Meter>,
    );
    const meter = screen.getByRole("meter", { name: "Storage used" });
    expect(meter.getAttribute("aria-valuemax")).toBe("16");
    expect(meter.getAttribute("aria-valuetext")).toBe("12 GB");
    expect(screen.getByText("12 GB of 16 GB")).toBeTruthy();
    const indicator = meter.querySelector<HTMLElement>("[data-slot=meter-indicator]");
    expect(indicator?.style.width).toBe("75%");
    await expectAccessible();
  });

  it("shows nothing for the lowest value", () => {
    render(<Meter aria-label="Storage used" min={10} max={20} value={10} />);
    const indicator = screen.getByRole("meter").querySelector("[data-slot=meter-indicator]");
    expect(indicator?.classList.contains("min-w-0")).toBe(true);
  });
});
