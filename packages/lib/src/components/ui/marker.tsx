import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const markerVariants = cva(
  "group/marker relative flex min-h-6 w-full items-center gap-2 text-start type-body-medium text-muted-foreground outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground [button]:cursor-pointer [button]:hover:text-foreground",
  {
    variants: {
      variant: {
        default: "",
        separator:
          "before:me-2 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ms-2 after:h-px after:min-w-0 after:flex-1 after:bg-border",
        border: "border-b border-border pb-2",
      },
    },
  }
)

/**
 * Line of text between messages, like a date or what an assistant is doing. Screen readers hear
 * one that appears in a `MessageScroller`. Elsewhere, add `role="status"`.
 */
function Marker({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(markerVariants({ variant, className })),
      },
      props
    ),
    render,
    state: {
      slot: "marker",
      variant,
    },
  })
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        // A `Spinner` is never smaller than 24px.
        "flex size-4.5 shrink-0 items-center justify-center [--icon-size:1.125rem] has-data-[slot=spinner]:size-6 [&_svg:not([class*='size-'])]:size-4.5",
        className
      )}
      {...props}
    />
  )
}

function MarkerContent({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-content"
      className={cn(
        "min-w-0 wrap-break-word group-data-[variant=separator]/marker:flex-none group-data-[variant=separator]/marker:text-center *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Marker, MarkerIcon, MarkerContent, markerVariants }
