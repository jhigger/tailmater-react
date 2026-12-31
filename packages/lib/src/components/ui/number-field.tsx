"use client"

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field"

import { MinusIcon, PlusIcon } from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { TextField, type TextFieldProps } from "@/components/ui/text-field"

type NumberProps = Pick<
  NumberFieldPrimitive.Root.Props,
  | "value"
  | "defaultValue"
  | "onValueChange"
  | "onValueCommitted"
  | "min"
  | "max"
  | "step"
  | "smallStep"
  | "largeStep"
  | "snapOnStep"
  | "allowOutOfRange"
  | "allowWheelScrub"
  | "format"
  | "locale"
  | "id"
  | "form"
  | "readOnly"
  | "required"
>

interface NumberFieldProps
  extends
    Omit<
      TextFieldProps,
      | keyof NumberProps
      | "type"
      | "trailing"
      | "multiline"
      | "container"
      | "control"
    >,
    NumberProps {
  decrementLabel?: string
  incrementLabel?: string
}

/**
 * `TextField` for an amount, with buttons that lower and raise it. The arrow keys do the same, so
 * the buttons are not Tab stops. `format` writes the number as a currency, percentage or unit.
 */
function NumberField({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min,
  max,
  step,
  smallStep,
  largeStep,
  snapOnStep,
  allowOutOfRange,
  allowWheelScrub,
  format,
  locale,
  id,
  form,
  readOnly,
  required,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  ...props
}: NumberFieldProps) {
  return (
    <TextField
      container={
        <NumberFieldPrimitive.Root
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          onValueCommitted={onValueCommitted}
          min={min}
          max={max}
          step={step}
          smallStep={smallStep}
          largeStep={largeStep}
          snapOnStep={snapOnStep}
          allowOutOfRange={allowOutOfRange}
          allowWheelScrub={allowWheelScrub}
          format={format}
          locale={locale}
          id={id}
          form={form}
          readOnly={readOnly}
          required={required}
        />
      }
      control={NumberFieldPrimitive.Input}
      trailing={
        <>
          <NumberFieldPrimitive.Decrement
            // The space keeps the 48px touch targets of the buttons apart.
            render={<IconButton aria-label={decrementLabel} className="me-2" />}
          >
            <MinusIcon />
          </NumberFieldPrimitive.Decrement>
          <NumberFieldPrimitive.Increment
            render={<IconButton aria-label={incrementLabel} />}
          >
            <PlusIcon />
          </NumberFieldPrimitive.Increment>
        </>
      }
      {...props}
    />
  )
}

export { NumberField }
export type { NumberFieldProps }
