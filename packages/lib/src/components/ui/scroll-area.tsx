"use client"

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"

/**
 * Scrolls its content with scrollbars that look the same in every browser. People can focus it
 * while there is something to scroll, so name it with `aria-label` or `aria-labelledby`.
 */
function ScrollArea({
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...props
}: ScrollAreaPrimitive.Root.Props) {
  const isNamed = Boolean(ariaLabel || ariaLabelledby)
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        // The name belongs to the element that takes the focus, and needs a role to be read.
        role={isNamed ? "region" : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        className="size-full rounded-[inherit] outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        // It stops before the corners, which can be round.
        "group/scroll-bar flex touch-none p-0.5 select-none data-[orientation=horizontal]:h-3 data-[orientation=horizontal]:items-end data-[orientation=horizontal]:px-2 data-[orientation=vertical]:w-3 data-[orientation=vertical]:justify-end data-[orientation=vertical]:py-2",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        // Thin like the scrollbars of Android, and easier to grab under a mouse.
        className="rounded-full bg-input transition-[width,height,background-color] motion-effects-fast group-hover/scroll-bar:bg-muted-foreground group-active/scroll-bar:bg-muted-foreground data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1 group-hover/scroll-bar:data-[orientation=horizontal]:h-2 group-hover/scroll-bar:data-[orientation=vertical]:w-2 group-active/scroll-bar:data-[orientation=horizontal]:h-2 group-active/scroll-bar:data-[orientation=vertical]:w-2 forced-colors:bg-[CanvasText]"
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
