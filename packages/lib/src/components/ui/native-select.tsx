import * as React from "react"
import { cn } from "cn"

import { ArrowDropDownIcon } from "@/components/ui/icon"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  ...props
}: NativeSelectProps) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-38",
        className
      )}
      data-slot="native-select-wrapper"
      data-size={size}
    >
      {/* Firefox leaves letter spacing out of the width of a select, which would
          cut off the longest option, so the text keeps normal spacing. */}
      <select
        data-slot="native-select"
        data-size={size}
        className="h-14 w-full min-w-0 cursor-default dark:scheme-dark appearance-none truncate rounded-(--corner-large) border border-input bg-transparent ps-4 pe-12 text-base tracking-normal outline-ring transition-colors motion-effects-fast select-none hover:bg-foreground/8 focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none aria-invalid:border-destructive aria-invalid:outline-destructive data-[size=sm]:h-10 data-[size=sm]:rounded-(--corner-medium) data-[size=sm]:ps-3 data-[size=sm]:pe-10 data-[size=sm]:text-sm"
        {...props}
      />
      <ArrowDropDownIcon
        data-slot="native-select-icon"
        className="pointer-events-none absolute end-4 top-1/2 size-6 -translate-y-1/2 text-muted-foreground group-data-[size=sm]/native-select:end-3"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
