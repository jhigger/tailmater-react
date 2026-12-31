import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vite-plus/test";

import { expectAccessible } from "@/test/axe";

import { Checkbox } from "./checkbox";
import { CheckboxGroup } from "./checkbox-group";
import { FieldLegend, FieldSet } from "./field";
import { List, ListItem, ListItemButton, ListItemContent, ListItemTitle } from "./list";

const toppings = ["Cheese", "Olives", "Onions"];

const checkbox = (name: string) => screen.getByRole("checkbox", { name });
const states = () =>
  screen.getAllByRole("checkbox").map((element) => element.getAttribute("aria-checked"));

function Toppings(props: Partial<React.ComponentProps<typeof CheckboxGroup>>) {
  return (
    <CheckboxGroup aria-label="Toppings" allValues={toppings} {...props}>
      <label>
        <Checkbox parent />
        All toppings
      </label>
      {toppings.map((topping) => (
        <label key={topping}>
          <Checkbox name="topping" value={topping} disabled={topping === "Onions"} />
          {topping}
        </label>
      ))}
    </CheckboxGroup>
  );
}

describe("CheckboxGroup", () => {
  it("shares one value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Toppings defaultValue={["Cheese"]} onValueChange={onValueChange} />);
    expect(screen.getByRole("group", { name: "Toppings" })).toBeTruthy();
    await expectAccessible();

    await user.click(checkbox("Olives"));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["Cheese", "Olives"]);
    await user.click(checkbox("Cheese"));
    expect(onValueChange.mock.lastCall?.[0]).toEqual(["Olives"]);
  });

  it("selects all with one checkbox, except those that are disabled", async () => {
    const user = userEvent.setup();
    render(<Toppings />);
    expect(states()).toEqual(["false", "false", "false", "false"]);

    await user.click(checkbox("All toppings"));
    expect(states()).toEqual(["mixed", "true", "true", "false"]);

    await user.click(checkbox("All toppings"));
    expect(states()).toEqual(["false", "false", "false", "false"]);
  });

  it("can be controlled", async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = React.useState(["Onions"]);
      return (
        <>
          <Toppings value={value} onValueChange={setValue} />
          <output>{value.join(", ")}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.click(checkbox("All toppings"));
    expect(screen.getByRole("status").textContent).toBe("Cheese, Olives, Onions");
    expect(states()).toEqual(["true", "true", "true", "true"]);
  });

  it("submits the values that are on", () => {
    render(
      <form aria-label="Pizza">
        <Toppings defaultValue={["Cheese", "Olives"]} />
      </form>,
    );
    const data = new FormData(screen.getByRole<HTMLFormElement>("form"));
    expect([...data]).toEqual([
      ["topping", "Cheese"],
      ["topping", "Olives"],
    ]);
  });

  it("can be disabled", async () => {
    const user = userEvent.setup();
    render(<Toppings disabled />);
    await user.click(checkbox("Cheese"));
    expect(states()).toEqual(["false", "false", "false", "false"]);
    expect(checkbox("Cheese").getAttribute("aria-disabled")).toBe("true");
  });

  it("works in a field set and a list", async () => {
    const user = userEvent.setup();
    render(
      <FieldSet>
        <FieldLegend>Toppings</FieldLegend>
        <CheckboxGroup defaultValue={["Cheese"]}>
          <List>
            {toppings.map((topping) => (
              <ListItem key={topping}>
                <ListItemButton render={<label />}>
                  <Checkbox value={topping} />
                  <ListItemContent>
                    <ListItemTitle>{topping}</ListItemTitle>
                  </ListItemContent>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </CheckboxGroup>
      </FieldSet>,
    );
    expect(screen.getByRole("group", { name: "Toppings" }).tagName).toBe("FIELDSET");
    await user.click(screen.getByText("Olives"));
    expect(states()).toEqual(["true", "true", "false"]);
    await expectAccessible();
  });
});
