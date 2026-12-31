"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { CheckIcon, XIcon } from "@/components/ui/icon"

/** How far the pointer moves before it drags the handle, so that an unsteady tap stays a tap. */
const dragDistance = { mouse: 4, touch: 8 }

/** Lets the handle follow the pointer. When released, it goes to the nearest side. */
function dragHandle(event: React.PointerEvent<HTMLElement>) {
  const root = event.currentTarget
  if (
    event.button !== 0 ||
    !event.isPrimary ||
    root.matches("[data-disabled], [data-readonly]")
  ) {
    return
  }

  const { pointerId } = event
  const slop = dragDistance[event.pointerType === "mouse" ? "mouse" : "touch"]
  const wasChecked = root.matches("[data-checked]")
  const direction = getComputedStyle(root).direction === "rtl" ? -1 : 1
  // The pressed handle is as wide as the inside of the switch is high.
  const travel = root.clientWidth - root.clientHeight
  let origin = event.clientX
  let position = wasChecked ? 1 : 0

  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  const isDragging = () => root.hasAttribute("data-dragging")
  const stop = () => {
    listeners.abort()
    root.removeAttribute("data-dragging")
    root.style.removeProperty("--switch-position")
  }

  window.addEventListener(
    "pointermove",
    (move) => {
      if (move.pointerId !== pointerId) return
      // The release can go missing, for example behind the menu of a right click.
      if ((move.buttons & 1) === 0) {
        stop()
        return
      }
      if (!isDragging()) {
        if (Math.abs(move.clientX - origin) < slop) return
        origin = move.clientX
        root.setPointerCapture?.(pointerId)
        root.setAttribute("data-dragging", "")
      }
      const moved = ((move.clientX - origin) * direction) / travel
      position = Math.min(1, Math.max(0, (wasChecked ? 1 : 0) + moved))
      root.style.setProperty("--switch-position", String(position))
    },
    options
  )
  window.addEventListener(
    "pointerup",
    (up) => {
      if (up.pointerId !== pointerId) return
      const wasDragged = isDragging()
      stop()
      if (!wasDragged) return
      if (position > 0.5 !== wasChecked) root.click()
      ignoreNextClick()
    },
    options
  )
  // Safari selects the text around the switch, and would drag selected text in place of the handle.
  for (const type of ["selectstart", "dragstart"]) {
    window.addEventListener(type, (event) => event.preventDefault(), options)
  }
  // For example when the page starts to scroll.
  window.addEventListener(
    "pointercancel",
    (cancel) => {
      if (cancel.pointerId === pointerId) stop()
    },
    options
  )
}

/**
 * The browser may click the switch after a drag, or a label around it, which would switch it
 * back. That click comes right after `pointerup`, so before the timeout.
 */
function ignoreNextClick() {
  const listener = new AbortController()
  window.addEventListener(
    "click",
    (event) => {
      event.preventDefault()
      event.stopPropagation()
    },
    { capture: true, signal: listener.signal }
  )
  window.setTimeout(() => listener.abort())
}

function Switch({
  className,
  size = "default",
  showIcons = true,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
  /** Show a check or cross inside the handle. */
  showIcons?: boolean
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer touch-pan-y items-center rounded-full border-2 border-input bg-surface-container-highest outline-ring focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors motion-effects-fast select-none aria-invalid:border-destructive data-[size=default]:h-8 data-[size=default]:w-13 data-[size=default]:[--thumb-pressed:28px] data-[size=default]:[--travel:20px] data-[size=sm]:h-6 data-[size=sm]:w-10 data-[size=sm]:[--thumb-pressed:20px] data-[size=sm]:[--travel:16px] data-checked:border-primary data-checked:bg-primary forced-colors:data-checked:bg-[Highlight] data-disabled:cursor-default data-disabled:opacity-38",
        className
      )}
      // A sheet or drawer around the switch should not follow the handle.
      data-base-ui-swipe-ignore="x"
      {...mergeProps<typeof SwitchPrimitive.Root>(
        { onPointerDown: dragHandle },
        props
      )}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        data-icons={showIcons}
        className={cn(
          "pointer-events-none relative flex size-(--thumb) translate-x-(--thumb-x) items-center justify-center rounded-full bg-input text-surface-container-highest forced-colors:forced-color-adjust-none forced-colors:bg-[CanvasText] forced-colors:text-[Canvas] forced-colors:data-checked:bg-[HighlightText] forced-colors:data-checked:text-[Highlight] transition-all motion-spatial-fast group-data-[size=default]/switch:[--thumb-x:2px] group-data-[size=default]/switch:[--thumb:24px] group-data-[size=sm]/switch:[--thumb-x:2px] group-data-[size=sm]/switch:[--thumb:16px] group-data-[size=default]/switch:data-[icons=false]:data-unchecked:[--thumb-x:6px] group-data-[size=default]/switch:data-[icons=false]:data-unchecked:[--thumb:16px] group-data-[size=sm]/switch:data-[icons=false]:data-unchecked:[--thumb-x:4px] group-data-[size=sm]/switch:data-[icons=false]:data-unchecked:[--thumb:12px] after:absolute after:top-1/2 after:left-1/2 after:size-10 after:-translate-1/2 group-data-[size=sm]/switch:after:size-8 after:rounded-full after:bg-foreground after:opacity-0 after:transition-opacity group-hover/switch:not-data-disabled:after:opacity-8 group-active/switch:not-data-disabled:not-data-readonly:after:opacity-10 group-focus-visible/switch:after:opacity-10 group-data-checked/switch:after:bg-primary data-checked:bg-primary-foreground data-checked:text-primary group-data-[size=default]/switch:data-checked:[--thumb-x:22px] group-data-[size=sm]/switch:data-checked:[--thumb-x:18px] rtl:-translate-x-(--thumb-x) [&>svg]:size-2/3",
          // The handle grows while it is pressed, and follows the pointer without a delay.
          "group-[&:is(:active,[data-dragging])]/switch:not-data-disabled:not-data-readonly:[--thumb-x:calc(var(--switch-position,0)*var(--travel))]! group-[&:is(:active,[data-dragging])]/switch:not-data-disabled:not-data-readonly:[--thumb:var(--thumb-pressed)]! group-[&:is(:active,[data-dragging])]/switch:not-data-disabled:not-data-readonly:data-checked:[--thumb-x:calc(var(--switch-position,1)*var(--travel))]! group-data-dragging/switch:transition-[width,height]"
        )}
      >
        {showIcons && (
          <>
            <XIcon className="group-data-checked/switch:hidden" />
            <CheckIcon className="hidden group-data-checked/switch:block" />
          </>
        )}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
