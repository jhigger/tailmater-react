"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        // The box looks like `Input`, and the control inside has no box of its own.
        "group/input-group relative flex min-h-14 w-full min-w-0 items-center rounded-(--corner-large) border border-input outline-ring transition-colors motion-effects-fast not-has-[button:hover]:hover:bg-foreground/8 has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:flex-col",
        "has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:-outline-offset-2 has-[[data-slot=input-group-control][aria-invalid=true]]:border-destructive has-[[data-slot=input-group-control][aria-invalid=true]]:outline-destructive has-[[data-slot=input-group-control]:disabled]:pointer-events-none has-[[data-slot=input-group-control]:disabled]:opacity-38",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto shrink-0 cursor-text items-center gap-2 text-base tracking-[0.03125em] text-muted-foreground select-none [&>svg:not([class*='size-'])]:size-6",
  {
    variants: {
      align: {
        // Material puts 16px beside an icon, and a prefix or suffix right next to the value.
        "inline-start":
          "order-first ps-4 pe-4 has-[>[data-slot=input-group-text]:last-child]:pe-0.5 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2",
        "inline-end":
          "order-last ps-4 pe-4 has-[>[data-slot=input-group-text]:first-child]:ps-0.5 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2",
        "block-start":
          "order-first min-h-12 w-full px-4 py-2 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2",
        "block-end":
          "order-last min-h-12 w-full px-4 py-2 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    // Only a larger target for the mouse. The keyboard reaches the control itself.
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button, a, input, select")) {
          return
        }
        event.currentTarget.parentElement
          ?.querySelector<HTMLElement>("[data-slot=input-group-control]")
          ?.focus()
      }}
      {...props}
    />
  )
}

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> & {
  /** `icon` is the size of the icon buttons in a `TextField`. */
  size?: "xs" | "sm" | "icon-xs" | "icon-sm" | "icon"
  type?: "button" | "submit" | "reset"
}) {
  return (
    <Button
      type={type}
      size={size}
      variant={variant}
      className={cn(
        variant === "ghost" &&
          size.startsWith("icon") &&
          "text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

/** Without the space where an addon already has some. */
const controlClassName =
  "flex-1 rounded-[inherit] border-0 hover:bg-transparent focus-visible:outline-none disabled:opacity-100 group-has-[>[data-align=inline-end]]/input-group:pe-0 group-has-[>[data-align=inline-start]]/input-group:ps-0"

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        controlClassName,
        "h-13.5 group-has-[>[data-align^=block]]/input-group:h-12 group-has-[>[data-align^=block]]/input-group:flex-none",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        controlClassName,
        "resize-none group-has-[>[data-align=block-end]]/input-group:pb-2 group-has-[>[data-align=block-start]]/input-group:pt-2",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
}
