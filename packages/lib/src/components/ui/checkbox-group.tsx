"use client"

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group"
import { cn } from "cn"

/**
 * Checkboxes that share a value, which lists the `value` of each one that is on. Name it with
 * `aria-label` or `aria-labelledby`, or put it in a `FieldSet` with a `FieldLegend`.
 *
 * For a checkbox that selects all others, pass their values as `allValues` and add a
 * `<Checkbox parent />`.
 */
function CheckboxGroup({ className, ...props }: CheckboxGroupPrimitive.Props) {
  return (
    <CheckboxGroupPrimitive
      data-slot="checkbox-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

export { CheckboxGroup }
