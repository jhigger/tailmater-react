"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreVerticalIcon } from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"

/** Whether an `OverflowItem` is in the menu. */
const OverflowMenuContext = React.createContext(false)

interface OverflowProps {
  /** One `OverflowItem` for each action, the most important ones first. */
  children: React.ReactNode
  /** The most places to use, counting the button of the menu. */
  maxItems?: number
  /** Replaces the button of the menu, for another name or look. */
  trigger?: React.ReactElement
}

/**
 * Moves the actions that do not fit into a menu. Put it directly in the element that lays the
 * actions out, such as `TopAppBarActions` or `ButtonGroup`. Use `ToolbarOverflow` in a `Toolbar`.
 *
 * The parent of that element needs a size of its own. When it is as wide as its content, there is
 * no telling how much room there is, and only `maxItems` applies.
 */
function Overflow({
  children,
  maxItems = Infinity,
  trigger = (
    <DropdownMenuTrigger render={<IconButton aria-label="More options" />}>
      <MoreVerticalIcon />
    </DropdownMenuTrigger>
  ),
}: OverflowProps) {
  const items = React.Children.toArray(children)
  const keys = items.map((item, index) =>
    React.isValidElement(item) ? String(item.key) : String(index)
  )
  const limit =
    items.length > maxItems ? Math.max(0, maxItems - 1) : keys.length
  const signature = [limit, ...keys].join()

  const markerRef = React.useRef<HTMLSpanElement>(null)
  const sizesRef = React.useRef({
    vertical: false,
    items: new Map<string, number>(),
    trigger: 0,
  })
  const focusRef = React.useRef<number | "trigger">(null)
  const measureRef = React.useRef(() => {})
  const [fit, setFit] = React.useState({
    signature: "",
    count: 0,
    hasMenu: false,
  })

  // Other items are all shown first, to measure them. This is done before the browser paints.
  // What was there stays until then, because it may have the focus.
  const isMeasured = fit.signature === signature
  const count = isMeasured
    ? fit.count
    : Math.min(items.length, Math.max(limit, fit.count))
  const hasMenu = count < items.length || (!isMeasured && fit.hasMenu)

  function measure() {
    const marker = markerRef.current
    const container = marker?.parentElement
    if (!marker || !container) return

    const sizes = sizesRef.current
    const { vertical, gap, elements, sizeOf, available } =
      measureContainer(container)
    if (sizes.vertical !== vertical) {
      sizesRef.current = { vertical, items: new Map(), trigger: 0 }
      setFit((current) => ({ ...current, signature: "" }))
      return
    }

    const start = elements.indexOf(marker) + 1
    const shown = elements.slice(start, start + count)
    const triggerElement = hasMenu ? elements[start + count] : undefined
    shown.forEach((element, index) =>
      sizes.items.set(keys[index], sizeOf(element))
    )
    if (triggerElement) sizes.trigger = sizeOf(triggerElement)

    const others = elements
      .filter(
        (element) => !shown.includes(element) && element !== triggerElement
      )
      .map(sizeOf)
    const isRoomFor = (length: number) => {
      const used = [
        ...others,
        ...keys.slice(0, length).map((key) => sizes.items.get(key) ?? 0),
        length < items.length ? sizes.trigger : 0,
      ].filter((size) => size > 0)
      const total = used.reduce((sum, size) => sum + size + gap, -gap)
      // Half a pixel of tolerance, for rounded sizes.
      return total <= available + 0.5
    }
    let next = limit
    while (next > 0 && !isRoomFor(next)) next--

    if (isMeasured && next === count) return

    // Focus would be lost with the element that has it, so it moves to what replaces it.
    const focused = container.ownerDocument.activeElement
    if (shown.slice(next).some((element) => element.contains(focused))) {
      focusRef.current = "trigger"
    } else if (
      next === items.length &&
      (triggerElement?.contains(focused) ||
        triggerElement?.ariaExpanded === "true")
    ) {
      focusRef.current = fit.count
    }
    setFit({ signature, count: next, hasMenu: next < items.length })
  }

  React.useLayoutEffect(() => {
    measureRef.current = measure

    const target = focusRef.current
    const marker = markerRef.current
    if (target !== null && marker?.parentElement) {
      const elements = childrenInFlow(marker.parentElement)
      const index = target === "trigger" ? count : target
      focusRef.current = null
      focusIn(elements[elements.indexOf(marker) + 1 + index])
    }
    measure()
  })

  React.useEffect(() => {
    const container = markerRef.current?.parentElement
    // Not in jsdom, where tests of other projects may run this.
    if (!container?.parentElement || typeof ResizeObserver === "undefined") {
      return
    }
    // Without `flushSync`, actions that do not fit would be visible for a moment.
    const observer = new ResizeObserver(() =>
      flushSync(() => measureRef.current())
    )
    observer.observe(container)
    observer.observe(container.parentElement)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Finds the element around it, so that the actions stay direct children of it. */}
      <span ref={markerRef} hidden />
      {items.slice(0, count)}
      {hasMenu && (
        <DropdownMenu>
          {trigger}
          <DropdownMenuContent align="end">
            <OverflowMenuContext.Provider value={true}>
              {items.slice(count)}
            </OverflowMenuContext.Provider>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </>
  )
}

/** An action, and what takes its place in the menu when it does not fit. */
function OverflowItem({
  children,
  menuItem,
}: {
  /** One element. It is removed when it does not fit, so keep its state outside of it. */
  children: React.ReactElement
  /** Usually a `DropdownMenuItem`, or a `DropdownMenuCheckboxItem` for a toggle. */
  menuItem: React.ReactNode
}) {
  return React.useContext(OverflowMenuContext) ? menuItem : children
}

/** Leaves out elements such as the focus guards that an open menu puts around its button. */
function childrenInFlow(container: HTMLElement) {
  return Array.from(container.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      !/absolute|fixed/.test(getComputedStyle(child).position)
  )
}

function focusIn(element?: HTMLElement) {
  element?.focus()
  if (element && !element.contains(element.ownerDocument.activeElement)) {
    element.querySelector<HTMLElement>("a, button, input")?.focus()
  }
}

/** Reads the natural size of the children, and the room there is for them. */
function measureContainer(container: HTMLElement) {
  const { parentElement: parent } = container
  const { flexDirection, columnGap, rowGap } = getComputedStyle(container)
  const vertical = flexDirection.startsWith("column")
  const axis = vertical ? "height" : "width"
  const sides = vertical ? ["top", "bottom"] : ["left", "right"]
  const elements = childrenInFlow(container)
  const original = container.style.cssText

  // As wide as its content, so that no child grows or shrinks.
  container.style.cssText = `${original}; transition: none; flex: none; ${axis}: max-content; min-${axis}: max-content; max-${axis}: none`
  const sizes = new Map(
    elements.map((element) => [
      element,
      getComputedStyle(element).display === "none"
        ? 0
        : read(element, axis, ...sides.map((side) => `margin-${side}`)),
    ])
  )
  container.style.cssText = original
  const parentSize = parent ? read(parent, axis) : 0

  // As wide as it can be without its content, while what is beside it keeps its natural size.
  container.style.cssText = `${original}; transition: none; flex: 99999 1 0px; ${axis}: 100%; min-${axis}: 0; contain: ${vertical ? "size" : "inline-size"}`
  const available =
    read(container, axis) -
    read(container, ...sides.map((side) => `padding-${side}`)) -
    read(container, ...sides.map((side) => `border-${side}-width`))
  // Without a size of its own, the parent does not tell how much room there is.
  const isUnlimited =
    (parent && read(parent, axis) < parentSize - 0.5) ||
    (vertical && available <= 0)
  container.style.cssText = original

  return {
    vertical,
    gap: parseFloat(vertical ? rowGap : columnGap) || 0,
    elements,
    sizeOf: (element: HTMLElement) => sizes.get(element) ?? 0,
    available: isUnlimited ? Infinity : available,
  }
}

/** The sum of some lengths in the style of an element. */
function read(element: HTMLElement, ...names: string[]) {
  const styles = getComputedStyle(element)
  return names.reduce(
    (sum, name) => sum + (parseFloat(styles.getPropertyValue(name)) || 0),
    0
  )
}

export { Overflow, OverflowItem }
export type { OverflowProps }
