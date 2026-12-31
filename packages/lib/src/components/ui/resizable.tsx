"use client"

import { cn } from "cn"
import * as ResizablePrimitive from "react-resizable-panels"

/** Material asks for touch targets of 48px. */
const targetSize = { coarse: 48, fine: 10 }

function ResizablePanelGroup({
  className,
  ...props
}: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      resizeTargetMinimumSize={targetSize}
      className={cn(
        "flex h-full w-full aria-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

/** A line between two panels. Name it with an `aria-label`, because it takes the focus. */
function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  /** Material's drag handle, in a space of 24px instead of the line. */
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        "group/resizable-handle relative flex items-center justify-center",
        // The touch target, where a finger moves the handle instead of scrolling the page.
        "pointer-coarse:after:absolute pointer-coarse:after:inset-y-0 pointer-coarse:after:left-1/2 pointer-coarse:after:w-12 pointer-coarse:after:-translate-x-1/2 pointer-coarse:after:touch-none pointer-coarse:aria-[orientation=horizontal]:after:inset-x-0 pointer-coarse:aria-[orientation=horizontal]:after:top-1/2 pointer-coarse:aria-[orientation=horizontal]:after:bottom-auto pointer-coarse:aria-[orientation=horizontal]:after:h-12 pointer-coarse:aria-[orientation=horizontal]:after:w-auto pointer-coarse:aria-[orientation=horizontal]:after:translate-x-0 pointer-coarse:aria-[orientation=horizontal]:after:-translate-y-1/2",
        withHandle
          ? "w-6 outline-none aria-[orientation=horizontal]:h-6 aria-[orientation=horizontal]:w-full"
          : "w-px bg-border forced-colors:bg-[CanvasText] outline-ring transition-colors motion-effects-fast focus-visible:outline-2 aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full data-[separator=active]:bg-foreground data-[separator=hover]:bg-input",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 h-12 w-1 shrink-0 rounded-full bg-input forced-colors:bg-[CanvasText] outline-offset-2 outline-ring transition-[width,height,background-color] motion-spatial-fast group-focus-visible/resizable-handle:outline-2 group-aria-disabled/resizable-handle:opacity-38 group-aria-[orientation=horizontal]/resizable-handle:h-1 group-aria-[orientation=horizontal]/resizable-handle:w-12 group-data-[separator=active]/resizable-handle:h-13 group-data-[separator=active]/resizable-handle:w-3 group-data-[separator=active]/resizable-handle:bg-foreground group-aria-[orientation=horizontal]/resizable-handle:group-data-[separator=active]/resizable-handle:h-3 group-aria-[orientation=horizontal]/resizable-handle:group-data-[separator=active]/resizable-handle:w-13" />
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup }
