"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "cn"

type SwipeSide = "start" | "end"

/** How far to swipe, in pixels, and how fast in pixels per second. From Material's Compose library. */
const DISTANCE_THRESHOLD = 56
const VELOCITY_THRESHOLD = 125

/** How far the pointer moves before it swipes, so that an unsteady tap stays a tap. */
const swipeSlop = { mouse: 4, touch: 8 }

/** Only the last part of a swipe, in milliseconds, tells how fast it was at the end. */
const VELOCITY_WINDOW = 100

/** People drag these themselves, or select text in them. */
const ignoredSelector =
  "[data-base-ui-swipe-ignore], [data-slot=slider], input, textarea, [contenteditable]"

const focusableSelector =
  "a[href], button:not(:disabled), input:not(:disabled), [tabindex='0']"

function animationsOf(root: HTMLElement) {
  return Promise.allSettled(
    root.getAnimations?.().map((animation) => animation.finished) ?? []
  )
}

/** The browser may click what was swiped. That click comes right after `pointerup`. */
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

function returnItem(root: HTMLElement) {
  root.style.removeProperty("height")
  root.style.removeProperty("--swipe-offset")
  root.removeAttribute("data-armed")
  void animationsOf(root).then(() => {
    // Not when someone swipes it again in the meantime.
    if (root.style.getPropertyValue("--swipe-offset") === "") {
      root.removeAttribute("data-swipe")
    }
  })
}

async function removeItem(
  root: HTMLElement,
  side: SwipeSide,
  onRemove: () => void
) {
  const { width, height } = root.getBoundingClientRect()
  root.style.setProperty(
    "--swipe-offset",
    `${side === "start" ? width : -width}px`
  )
  await animationsOf(root)
  // Close the space it leaves, so that the items below do not jump.
  root.style.height = `${height}px`
  root.getBoundingClientRect()
  root.style.height = "0px"
  await animationsOf(root)

  // Something else already removed it.
  if (!root.isConnected) return
  flushSync(onRemove)
  // It stays, for example because someone still has to confirm.
  if (root.isConnected) returnItem(root)
}

/** Lets an item follow the pointer to the sides that have an action. */
function swipeItem(
  root: HTMLElement,
  event: PointerEvent,
  onSwipe: (side: SwipeSide) => void
) {
  const target = event.target as Element
  if (
    event.button !== 0 ||
    !event.isPrimary ||
    target.closest(ignoredSelector) !== root ||
    root.hasAttribute("data-leaving")
  ) {
    return
  }

  const { pointerId } = event
  const slop = swipeSlop[event.pointerType === "mouse" ? "mouse" : "touch"]
  const direction = getComputedStyle(root).direction === "rtl" ? -1 : 1
  const width = root.offsetWidth
  const actionOf = (side: SwipeSide) =>
    root.querySelector(
      `:scope > [data-slot=swipe-to-dismiss-action][data-side=${side}]`
    )
  const furthest = actionOf("start") ? width : 0
  const nearest = actionOf("end") ? -width : 0

  let origin = event.clientX
  // Positive when it reveals the action at the start.
  let offset = 0
  let samples: { time: number; offset: number }[] = []

  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  const isSwiping = () => root.hasAttribute("data-swiping")
  const stop = () => {
    listeners.abort()
    root.removeAttribute("data-swiping")
  }
  const cancel = () => {
    const wasSwiping = isSwiping()
    stop()
    if (wasSwiping) returnItem(root)
  }
  const sideOf = (value: number): SwipeSide => (value > 0 ? "start" : "end")

  function follow(move: PointerEvent) {
    offset = Math.min(
      furthest,
      Math.max(nearest, (move.clientX - origin) * direction)
    )
    samples = samples.filter(
      ({ time }) => move.timeStamp - time <= VELOCITY_WINDOW
    )
    samples.push({ time: move.timeStamp, offset })
    root.style.setProperty("--swipe-offset", `${offset}px`)
    root.setAttribute("data-swipe", sideOf(offset))
    root.toggleAttribute("data-armed", Math.abs(offset) >= DISTANCE_THRESHOLD)
  }

  function velocityAt(time: number) {
    // None when it was held still before the release.
    const first = samples.find(
      (sample) => time - sample.time <= VELOCITY_WINDOW
    )
    if (!first) return 0
    return ((offset - first.offset) / Math.max(1, time - first.time)) * 1000
  }

  window.addEventListener(
    "pointermove",
    (move) => {
      if (move.pointerId !== pointerId) return
      // The release can go missing, for example behind the menu of a right click.
      if ((move.buttons & 1) === 0) {
        cancel()
        return
      }
      if (!isSwiping()) {
        const distance = move.clientX - origin
        const isVertical =
          Math.abs(move.clientY - event.clientY) > Math.abs(distance)
        if (isVertical && Math.abs(move.clientY - event.clientY) >= slop) {
          stop()
          return
        }
        if (Math.abs(distance) < slop) return
        // It may still be on its way back from the last swipe.
        const current =
          parseFloat(
            getComputedStyle(root).getPropertyValue("--swipe-offset")
          ) || 0
        // Not from where it is now, as a quick flick can be over in a single move.
        origin += Math.sign(distance) * slop - current * direction
        samples = [{ time: event.timeStamp, offset: current }]
        root.setPointerCapture?.(pointerId)
        root.setAttribute("data-swiping", "")
      }
      follow(move)
    },
    options
  )
  window.addEventListener(
    "pointerup",
    (up) => {
      if (up.pointerId !== pointerId) return
      const wasSwiping = isSwiping()
      stop()
      if (!wasSwiping) return
      ignoreNextClick()

      const side = sideOf(offset)
      const velocity = velocityAt(up.timeStamp) * Math.sign(offset)
      const isFlick = Math.abs(velocity) >= VELOCITY_THRESHOLD
      const isFar = Math.abs(offset) >= DISTANCE_THRESHOLD
      // A flick back returns the item, however far it is.
      if (offset === 0 || (isFlick ? velocity < 0 : !isFar)) {
        returnItem(root)
        return
      }
      if (actionOf(side)?.hasAttribute("data-keeps-item")) {
        returnItem(root)
        onSwipe(side)
        return
      }
      root.setAttribute("data-armed", "")
      root.setAttribute("data-leaving", "")
      void removeItem(root, side, () => onSwipe(side)).finally(() =>
        root.removeAttribute("data-leaving")
      )
    },
    options
  )
  // For example when the page starts to scroll.
  window.addEventListener(
    "pointercancel",
    (event) => {
      if (event.pointerId === pointerId) cancel()
    },
    options
  )
  // Browsers would select text, or drag a link or image, in place of the item.
  for (const type of ["selectstart", "dragstart"]) {
    window.addEventListener(type, (event) => event.preventDefault(), options)
  }
}

/** Whether the focus is in the item, or in a menu or other popup that a button in it opened. */
function hasFocus(item: HTMLElement) {
  const focused = document.activeElement
  if (item.contains(focused)) return true
  return Array.from(item.querySelectorAll("[aria-controls]")).some((trigger) =>
    document
      .getElementById(trigger.getAttribute("aria-controls") ?? "")
      ?.contains(focused)
  )
}

/** Without this, the focus would go to the top of the page when the item with the focus is gone. */
function useFocusAfterRemoval(ref: React.RefObject<HTMLElement | null>) {
  React.useLayoutEffect(() => {
    const item = ref.current
    if (!item) return
    return () => {
      if (!hasFocus(item)) return
      const neighbors = [item.nextElementSibling, item.previousElementSibling]
      queueMicrotask(() => {
        // React also runs this for items that stay, and the page may have moved the focus itself.
        if (item.isConnected || document.activeElement !== document.body) return
        for (const neighbor of neighbors) {
          const next = neighbor?.isConnected
            ? neighbor.querySelector<HTMLElement>(focusableSelector)
            : null
          if (next) {
            next.focus()
            return
          }
        }
      })
    }
  }, [ref])
}

interface SwipeToDismissProps extends useRender.ComponentProps<"li"> {
  /**
   * Called with the side of the action. Remove the item here. When it is still there after
   * this, it slides back.
   */
  onSwipe?: (side: SwipeSide) => void
  disabled?: boolean
}

/**
 * An item of a `List` that people can swipe sideways. It holds a `SwipeToDismissAction` for one
 * or both sides, and a `<ListItem render={<div />}>`. Swiping does not work with a keyboard or
 * screen reader, so offer the same actions in another way, such as a button or menu in the item.
 */
function SwipeToDismiss({
  className,
  render,
  ref,
  onSwipe,
  disabled = false,
  ...props
}: SwipeToDismissProps) {
  const rootRef = React.useRef<HTMLLIElement>(null)
  useFocusAfterRemoval(rootRef)

  // The item may render again, with another handler, before the end of the animation.
  const onSwipeRef = React.useRef(onSwipe)
  React.useLayoutEffect(() => {
    onSwipeRef.current = onSwipe
  })
  React.useEffect(() => {
    const root = rootRef.current
    if (!root || disabled) return
    const listeners = new AbortController()
    root.addEventListener(
      "pointerdown",
      (event) => swipeItem(root, event, (side) => onSwipeRef.current?.(side)),
      { signal: listeners.signal }
    )
    return () => listeners.abort()
  }, [disabled])

  return useRender({
    defaultTagName: "li",
    render,
    ref: ref ? [rootRef, ref] : rootRef,
    props: mergeProps<"li">(
      {
        className: cn(
          "group/swipe relative flex touch-pan-y touch-pinch-zoom flex-col overflow-clip transition-[--swipe-offset,height] motion-spatial-fast data-leaving:motion-effects-default data-swiping:cursor-grabbing data-swiping:transition-none motion-reduce:transition-none",
          // The same corners as a `ListItem`, which gets them from here. All are round while it moves.
          "group-data-[variant=segmented]/list:first:[--list-item-top:var(--corner-large)] group-data-[variant=segmented]/list:last:[--list-item-bottom:var(--corner-large)] data-swipe:[--list-item-corner:var(--corner-large)]",
          "data-swipe:[&>:not([data-slot=swipe-to-dismiss-action])]:translate-x-(--swipe-offset) data-swipe:rtl:[&>:not([data-slot=swipe-to-dismiss-action])]:-translate-x-(--swipe-offset)",
          disabled && "touch-auto",
          className
        ),
      },
      {
        // A sheet or drawer around the item should not follow the pointer.
        ...(disabled ? undefined : { "data-base-ui-swipe-ignore": "x" }),
        ...props,
      }
    ),
    state: { slot: "swipe-to-dismiss" },
  })
}

/**
 * What shows beside the item while people swipe it, usually an icon. The one at the `start` shows
 * when they swipe toward the end. It is gray until they have swiped far enough.
 */
function SwipeToDismissAction({
  className,
  side,
  variant = "default",
  keepsItem = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side: SwipeSide
  variant?: "default" | "destructive"
  /** The item slides back right away, for an action that does not remove it. */
  keepsItem?: boolean
}) {
  return (
    <div
      aria-hidden
      data-slot="swipe-to-dismiss-action"
      data-side={side}
      data-variant={variant}
      data-keeps-item={keepsItem ? "" : undefined}
      className={cn(
        "absolute inset-y-0 hidden overflow-clip rounded-(--corner-large) transition-colors motion-effects-fast [--icon-size:1.5rem] forced-colors:edge",
        // Next to the item, with a gap of 4px.
        "data-[side=start]:start-0 data-[side=start]:w-[max(0px,var(--swipe-offset)-4px)] data-[side=start]:group-data-[swipe=start]/swipe:block",
        "data-[side=end]:end-0 data-[side=end]:w-[max(0px,-1*var(--swipe-offset)-4px)] data-[side=end]:group-data-[swipe=end]/swipe:block",
        variant === "destructive"
          ? "bg-destructive text-destructive-foreground"
          : "bg-primary text-primary-foreground",
        "group-not-data-armed/swipe:bg-surface-container-highest group-not-data-armed/swipe:text-muted-foreground forced-colors:group-data-armed/swipe:highlight",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "absolute inset-y-0 flex items-center gap-2 px-6 type-label-large whitespace-nowrap transition-transform motion-spatial-fast group-not-data-armed/swipe:scale-80",
          side === "start" ? "start-0" : "end-0"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export { SwipeToDismiss, SwipeToDismissAction }
export type { SwipeToDismissProps }
