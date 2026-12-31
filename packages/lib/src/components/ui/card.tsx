import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-(--corner-medium) py-(--card-spacing) text-sm text-card-foreground [--card-spacing:--spacing(4)] has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] *:[img:first-child]:rounded-t-(--corner-medium) *:[img:last-child]:rounded-b-(--corner-medium)",
  {
    variants: {
      variant: {
        elevated: "bg-card shadow forced-colors:not-focus-visible:edge",
        filled:
          "bg-surface-container-highest forced-colors:not-focus-visible:edge",
        outlined: "border border-border bg-background",
      },
    },
    defaultVariants: {
      variant: "elevated",
    },
  }
)

function Card({
  className,
  size = "default",
  variant = "elevated",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(cardVariants({ variant, className }))}
      {...props}
    />
  )
}

const cardButtonVariants = cva(
  // Buttons are only as wide as their content, unlike other blocks.
  "relative w-full cursor-pointer text-start outline-ring transition-shadow motion-effects-default state-layer select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-38 data-dragged:cursor-grabbing data-dragged:after:opacity-16!",
  {
    variants: {
      variant: {
        elevated: "hover:shadow-md active:shadow data-dragged:shadow-xl",
        filled: "hover:shadow active:shadow-none data-dragged:shadow-lg",
        outlined:
          "hover:shadow focus-visible:border-foreground active:shadow-none data-dragged:shadow-lg",
      },
    },
  }
)

interface CardButtonProps extends useRender.ComponentProps<"button"> {
  size?: "default" | "sm"
  variant?: "elevated" | "filled" | "outlined"
  /** Lifts the card, for as long as people drag it. */
  dragged?: boolean
}

/**
 * Card that is one large button, in place of `Card`. Use `render={<a href="…" />}` for a link.
 * It can't hold other buttons, links or controls. Those go in a `Card`.
 */
function CardButton({
  className,
  size = "default",
  variant = "elevated",
  dragged = false,
  render,
  ...props
}: CardButtonProps) {
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        className: cn(
          cardVariants({ variant }),
          cardButtonVariants({ variant }),
          className
        ),
      },
      render ? props : { type: "button", ...props }
    ),
    state: { slot: "card-button", size, variant, dragged },
  })
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-(--corner-medium) px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "text-base leading-snug font-medium tracking-[0.15px] group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-sm tracking-[0.25px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center justify-end gap-2 px-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardButton,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
}
export type { CardButtonProps }
