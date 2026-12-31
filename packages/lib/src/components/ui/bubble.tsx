import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Bubbles that one person sent in a row. Like Material's connected buttons they are close
 * together, with small corners between them on the side of the sender.
 */
function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="bubble-group"
      className={cn(
        "flex w-full min-w-0 flex-col gap-0.5 *:data-[slot=bubble]:not-first:[--bubble-top:var(--corner-extra-small)] *:data-[slot=bubble]:not-last:[--bubble-bottom:var(--corner-extra-small)]",
        className
      )}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  // The margins are for the reactions, which hang over the edge.
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 [--bubble-bottom:var(--corner-large-increased)] [--bubble-top:var(--corner-large-increased)] group-data-[align=end]/message:self-end has-[>[data-slot=bubble-reactions][data-side=bottom]]:mb-5 has-[>[data-slot=bubble-reactions][data-side=top]]:mt-5 data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default:
          "*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-primary-foreground",
        secondary:
          "*:data-[slot=bubble-content]:bg-secondary *:data-[slot=bubble-content]:text-secondary-foreground",
        muted:
          "*:data-[slot=bubble-content]:bg-surface-container-highest *:data-[slot=bubble-content]:text-foreground",
        tinted:
          "*:data-[slot=bubble-content]:bg-primary-container *:data-[slot=bubble-content]:text-primary-container-foreground",
        outline:
          "*:data-[slot=bubble-content]:border *:data-[slot=bubble-content]:border-border *:data-[slot=bubble-content]:bg-background",
        ghost:
          "*:data-[slot=bubble-content]:rounded-none *:data-[slot=bubble-content]:p-0",
        destructive:
          "*:data-[slot=bubble-content]:bg-destructive-container *:data-[slot=bubble-content]:text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  }) {
  return (
    <div
      data-slot="bubble"
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

/** The bubble itself. Use `render={<button />}` or `render={<a href="…" />}` to make it clickable. */
function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "relative w-fit max-w-full min-w-0 overflow-hidden rounded-(--corner-large-increased) rounded-ss-(--bubble-top) rounded-es-(--bubble-bottom) px-4 py-2.5 type-body-medium wrap-break-word group-data-[align=end]/bubble:self-end",
          // At the end, the small corners of a group are on the other side.
          "in-[[data-slot=bubble][data-align=end],[data-slot=message][data-align=end]]:rounded-ss-(--corner-large-increased) in-[[data-slot=bubble][data-align=end],[data-slot=message][data-align=end]]:rounded-se-(--bubble-top) in-[[data-slot=bubble][data-align=end],[data-slot=message][data-align=end]]:rounded-ee-(--bubble-bottom) in-[[data-slot=bubble][data-align=end],[data-slot=message][data-align=end]]:rounded-es-(--corner-large-increased)",
          // The focus ring is inside, as a list that scrolls would cut it off.
          "[button,a]:cursor-pointer [button,a]:text-start [button,a]:outline-current [button,a]:state-layer [button,a]:focus-visible:outline-2 [button,a]:focus-visible:-outline-offset-4 forced-colors:not-focus-visible:group-not-data-[variant=ghost]/bubble:edge",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "bubble-content",
    },
  })
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-surface-container-high forced-colors:edge px-2 py-0.5 type-body-medium text-foreground ring-2 ring-background has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "start-3",
        end: "end-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-slot="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
