import * as React from "react"
import { cn } from "cn"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronRightIcon } from "@/components/ui/icon"

/** The steps that an assistant or a job went through. */
function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:items-center *:has-[>[data-slot=trace-line]]:rounded-(--corner-extra-small) *:has-[>[data-slot=trace-line]]:text-start *:has-[>[data-slot=trace-line]]:outline-ring *:has-[>[data-slot=trace-line]]:focus-visible:outline-2 *:has-[>[data-slot=trace-line]]:focus-visible:outline-offset-2 pointer-coarse:*:[a,button]:min-h-12",
        className
      )}
      {...props}
    />
  )
}

/**
 * One step. Put it in a link or button to make it clickable. `status` only changes how it looks,
 * so say it in the `TraceTitle` too, like "Running the tests" or "The tests failed".
 */
function TraceLine({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & {
  status?: "running" | "error" | "pending"
}) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        // More transparent than this, waiting steps would be hard to read.
        "flex min-h-6 w-fit max-w-full min-w-0 items-center gap-2 type-body-medium text-muted-foreground transition-colors motion-effects-fast in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-80 data-[status=running]:*:data-[slot=trace-title]:shimmer",
        className
      )}
      {...props}
    />
  )
}

function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn(
        // As wide as the smallest `Spinner`, so that the titles stay below each other.
        "flex size-6 shrink-0 items-center justify-center [--icon-size:1.25rem] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 [[data-slot=trace-title]~&]:-ms-1",
        className
      )}
      {...props}
    />
  )
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-title"
      className={cn("min-w-0 truncate motion-reduce:shimmer-none", className)}
      {...props}
    />
  )
}

function TraceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-description"
      className={cn(
        "shrink-0 type-body-small text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TraceCollapsible({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Collapsible>, "open"> &
  (
    | { open?: undefined }
    | {
        open: boolean
        onOpenChange: NonNullable<
          React.ComponentProps<typeof Collapsible>["onOpenChange"]
        >
      }
  )) {
  return (
    <Collapsible
      data-slot="trace-collapsible"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...props}
    />
  )
}

function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleTrigger>) {
  return (
    <CollapsibleTrigger
      data-slot="trace-collapsible-trigger"
      className={cn(
        "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-(--corner-extra-small) text-start text-muted-foreground outline-ring transition-colors motion-effects-fast hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 has-[[data-status=error]]:text-destructive pointer-coarse:min-h-12",
        className
      )}
      {...props}
    >
      {children}
      <TraceIcon className="transition-transform motion-spatial-fast group-aria-expanded/trace-collapsible-trigger:rotate-90 rtl:rotate-180 rtl:group-aria-expanded/trace-collapsible-trigger:rotate-90">
        <ChevronRightIcon />
      </TraceIcon>
    </CollapsibleTrigger>
  )
}

function TraceCollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CollapsibleContent>) {
  return (
    <CollapsibleContent data-slot="trace-collapsible-content" {...props}>
      <div
        data-slot="trace-collapsible-content-inner"
        className={cn(
          // The line is below the middle of the icon.
          "ms-[calc(--spacing(3)-1px)] mt-1 min-w-0 border-s border-border ps-5 type-body-medium wrap-break-word text-muted-foreground",
          className
        )}
      >
        {children}
      </div>
    </CollapsibleContent>
  )
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
}
