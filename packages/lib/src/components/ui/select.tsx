"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"

import {
  ArrowDropDownIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  OctagonXIcon,
} from "@/components/ui/icon"
import type { TextFieldProps } from "@/components/ui/text-field"

const Select = SelectPrimitive.Root

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn(
        "not-first:[--select-item-top:var(--corner-extra-small)] not-last:[--select-item-bottom:var(--corner-extra-small)]",
        className
      )}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("block flex-1 truncate text-start", className)}
      {...props}
    />
  )
}

/** A `TextField` that opens the list. `className` applies to the wrapper of the field. */
function SelectTrigger({
  className,
  size = "default",
  label,
  variant = "filled",
  description,
  error,
  leading,
  children,
  ...props
}: Omit<SelectPrimitive.Trigger.Props, "className"> &
  Pick<
    TextFieldProps,
    "className" | "variant" | "description" | "error" | "leading"
  > & {
    /** `sm` is 40px high, without space for a visible label. */
    size?: "sm" | "default"
    /** Floating label. Without it, name the field with a `FieldLabel` or `aria-label`. */
    label?: React.ReactNode
  }) {
  const messageId = React.useId()
  const message = error || description
  const hasFloatingLabel = Boolean(label) && size === "default"

  return (
    <div
      data-slot="select-field"
      className={cn(
        "relative has-[[data-slot=select-trigger][data-disabled]]:opacity-38",
        label ? "w-full" : "w-fit min-w-36",
        className
      )}
    >
      <SelectPrimitive.Trigger
        data-slot="select-trigger"
        data-size={size}
        className={cn(
          // `TextFieldGroup` sets the variables of the corners.
          "group/select-trigger peer relative flex h-14 w-full cursor-default items-center gap-4 rounded-t-[var(--text-field-top,var(--corner-large))] rounded-b-[var(--text-field-bottom,var(--corner-large))] px-4 text-start text-base tracking-[0.03125em] whitespace-nowrap text-foreground outline-ring transition-[background-color] motion-effects-fast select-none state-layer before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 aria-invalid:outline-destructive data-disabled:pointer-events-none data-placeholder:text-muted-foreground data-popup-open:outline-2 data-popup-open:-outline-offset-2 data-[size=sm]:h-10 data-[size=sm]:gap-2 data-[size=sm]:rounded-(--corner-medium) data-[size=sm]:px-3 data-[size=sm]:text-sm data-[size=sm]:tracking-[0.25px]",
          variant === "outlined"
            ? "before:border-border aria-invalid:before:border-destructive"
            : "bg-surface-container aria-invalid:bg-destructive-container",
          // The label rests on the placeholder until the field is active. Closing the list returns the
          // focus, so with a mouse only `focus-visible` lets the label go back.
          hasFloatingLabel &&
            "pt-6 pb-2 data-placeholder:not-focus-visible:not-data-popup-open:*:data-[slot=select-value]:opacity-0"
        )}
        aria-invalid={error ? true : undefined}
        {...(message && { "aria-describedby": messageId })}
        {...props}
      >
        {leading && (
          <span
            className={cn(
              "flex shrink-0 items-center text-muted-foreground",
              hasFloatingLabel && "-mt-4"
            )}
          >
            {leading}
          </span>
        )}
        {children}
        <span
          className={cn(
            "flex shrink-0 items-center gap-2",
            hasFloatingLabel && "-mt-4"
          )}
        >
          <OctagonXIcon className="hidden size-6 text-destructive group-aria-invalid/select-trigger:block" />
          <SelectPrimitive.Icon
            render={
              <ArrowDropDownIcon className="pointer-events-none size-6 shrink-0 text-muted-foreground transition-transform motion-spatial-fast group-data-popup-open/select-trigger:rotate-180 motion-reduce:transition-none" />
            }
          />
        </span>
      </SelectPrimitive.Trigger>
      {label && (
        <SelectPrimitive.Label
          data-slot="select-field-label"
          className={cn(
            // Transforms stay smooth while the page is busy, unlike `top` and `font-size`.
            hasFloatingLabel
              ? "pointer-events-none absolute end-12 top-4 truncate text-base tracking-[0.03125em] text-muted-foreground origin-top-left transition-[translate,scale] motion-spatial-fast rtl:origin-top-right peer-focus-visible:-translate-y-2.25 peer-focus-visible:scale-75 peer-aria-invalid:text-destructive peer-data-popup-open:-translate-y-2.25 peer-data-popup-open:scale-75 peer-not-data-placeholder:-translate-y-2.25 peer-not-data-placeholder:scale-75"
              : "sr-only",
            leading ? "start-14" : "start-4"
          )}
        >
          {label}
        </SelectPrimitive.Label>
      )}
      {message && (
        <p
          id={messageId}
          data-slot={error ? "select-field-error" : "select-field-description"}
          className={cn(
            "mt-0.5 px-4 text-xs",
            error ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {message}
        </p>
      )}
    </div>
  )
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  // Material's menus open below or above their field instead of covering it.
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50 outline-none"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            // A transition would only start a few frames after the one of the label.
            "relative isolate z-50 flex max-h-(--available-height) w-max max-w-[min(max(17.5rem,var(--anchor-width)),var(--available-width))] min-w-[max(7rem,var(--anchor-width))] origin-(--transform-origin) flex-col overflow-hidden rounded-(--corner-large) bg-surface-container-low text-popover-foreground shadow-md forced-colors:edge transition-[scale,opacity] outline-none motion-spatial-fast data-ending-style:scale-80 data-ending-style:opacity-0 data-ending-style:motion-effects-fast data-open:animate-in data-open:fade-in-0 data-open:zoom-in-80 motion-reduce:data-ending-style:scale-100",
            className
          )}
          {...props}
        >
          {alignItemWithTrigger && <SelectScrollUpButton />}
          <SelectPrimitive.List
            data-slot="select-list"
            className={cn(
              "min-h-0 scroll-py-1 overflow-y-auto overscroll-contain px-1 outline-none",
              !alignItemWithTrigger && "max-h-72"
            )}
          >
            {children}
          </SelectPrimitive.List>
          {alignItemWithTrigger && <SelectScrollDownButton />}
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "mt-0.5 -mb-0.5 flex min-h-8 items-center px-3 type-label-large text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      // `data-selected:` from shadcn's styles only matches `data-selected="true"`.
      className={cn(
        "relative my-1 flex min-h-11 cursor-default items-center gap-2 rounded-(--corner-extra-small) py-2 ps-3 pe-10 type-label-large outline-ring transition-[border-radius,background-color] motion-spatial-fast select-none state-layer [--icon-size:1.25rem] before:absolute before:inset-x-0 before:-inset-y-0.5 first:rounded-t-[var(--select-item-top,var(--corner-medium))] last:rounded-b-[var(--select-item-bottom,var(--corner-medium))] focus-visible:outline-2 data-disabled:pointer-events-none data-disabled:opacity-38 data-[selected]:rounded-(--corner-medium)! data-[selected]:bg-tertiary-container data-[selected]:text-tertiary-container-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 items-center gap-2">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-3 flex items-center justify-center" />
        }
      >
        <CheckIcon />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none mx-2 my-1.5 h-px bg-border forced-colors:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-surface-container-low py-1 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-surface-container-low py-1 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
