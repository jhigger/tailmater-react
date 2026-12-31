"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"

import { MinusIcon } from "@/components/ui/icon"

/** One input over all the slots, so pasting and codes from text messages work. */
function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        // Codes read from left to right in every language, but line up with the text around them.
        "group/input-otp flex w-fit max-w-full items-center gap-2 [direction:ltr] has-disabled:opacity-38 rtl:justify-end",
        containerClassName
      )}
      spellCheck={false}
      className={cn(
        // High contrast themes would show its text, which is transparent otherwise.
        "disabled:cursor-not-allowed forced-colors:opacity-0!",
        className
      )}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex min-w-0 items-center gap-0.5", className)}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      // The input has the value already.
      aria-hidden
      className={cn(
        // Connected like a `TextFieldGroup`. The outline is stronger than that of a `TextField`,
        // because an empty slot has no label that shows where it is.
        "relative flex h-14 w-12 min-w-0 items-center justify-center rounded-(--corner-extra-small) border border-input type-title-large outline-ring transition-colors motion-effects-fast first:rounded-s-(--corner-large) last:rounded-e-(--corner-large) group-has-[input[aria-invalid=true]]/input-otp:border-destructive group-has-[input[aria-invalid=true]]/input-otp:outline-destructive aria-invalid:border-destructive aria-invalid:outline-destructive data-[active=true]:outline-2 data-[active=true]:-outline-offset-2",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-6 w-px animate-caret-blink bg-primary forced-colors:bg-[CanvasText] duration-1000 motion-reduce:animate-none" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
