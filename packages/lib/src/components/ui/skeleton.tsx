import * as React from "react"
import { cn } from "cn"

/** Stands in for content that is loading. Set `aria-busy` on the part of the page that loads. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-(--corner-small) bg-muted forced-colors:edge motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
