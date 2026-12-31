"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

/** How long the tooltip stays after the pointer leaves, in milliseconds. */
const CLOSE_DELAY = 1500

/** How long to hold a finger on the trigger, in milliseconds. */
const LONG_PRESS_DELAY = 500

type RichTooltipHandle = PopoverPrimitive.Handle<unknown>

const RichTooltipContext = React.createContext<{
  handle: RichTooltipHandle
  popupId: string
  isOpen: boolean
  persistent: boolean
} | null>(null)

function useRichTooltip() {
  const context = React.useContext(RichTooltipContext)
  if (!context) {
    throw new Error("The parts of a RichTooltip must be inside of it.")
  }
  return context
}

/** The one that is open. Material shows only one at a time. */
let openTooltip: RichTooltipHandle | null = null

/**
 * Tooltip with an optional title and buttons, for longer explanations. It opens on hover, on
 * keyboard focus and when a finger holds the trigger.
 */
function RichTooltip({
  persistent = false,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: Omit<
  PopoverPrimitive.Root.Props,
  "defaultTriggerId" | "handle" | "modal" | "triggerId"
> & {
  /**
   * Opens with a click instead, and stays until people press something else. Material advises
   * against it on icon buttons.
   */
  persistent?: boolean
}) {
  const popupId = React.useId()
  // A popover and not a tooltip, so that the Tab key can reach the buttons.
  const [handle] = React.useState(() => PopoverPrimitive.createHandle())
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const context = React.useMemo(
    () => ({ handle, popupId, isOpen, persistent }),
    [handle, popupId, isOpen, persistent]
  )

  React.useEffect(() => {
    if (!isOpen) return
    if (openTooltip !== handle) openTooltip?.close()
    openTooltip = handle
    return () => {
      if (openTooltip === handle) openTooltip = null
    }
  }, [handle, isOpen])

  return (
    <RichTooltipContext.Provider value={context}>
      <PopoverPrimitive.Root
        handle={handle}
        open={isOpen}
        onOpenChange={(next, details) => {
          onOpenChange?.(next, details)
          if (!details.isCanceled) setInternalOpen(next)
        }}
        {...props}
      />
    </RichTooltipContext.Provider>
  )
}

/** Opens the tooltip on keyboard focus and a long press. Popovers only know hover and clicks. */
function useTransientTrigger(triggerId: string) {
  const { handle, popupId } = useRichTooltip()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const isTouch = React.useRef(false)
  const isLongPress = React.useRef(false)
  const stopTimer = () => clearTimeout(timer.current)
  React.useEffect(() => stopTimer, [])

  return {
    openOnHover: true,
    closeDelay: CLOSE_DELAY,
    // A click does what the button is for, not something with the tooltip.
    "aria-expanded": undefined,
    "aria-controls": undefined,
    onClick(event) {
      event.preventBaseUIHandler()
    },
    onClickCapture(event) {
      if (!isLongPress.current) return
      isLongPress.current = false
      event.preventDefault()
      event.stopPropagation()
    },
    onFocus(event) {
      // The focus also comes back when the tooltip closes, which should not open it again.
      const isReturning = document
        .getElementById(popupId)
        ?.contains(event.relatedTarget)
      if (!isReturning && event.currentTarget.matches(":focus-visible")) {
        handle.open(triggerId)
      }
    },
    onPointerDown(event) {
      isTouch.current = event.pointerType === "touch"
      isLongPress.current = false
      if (!isTouch.current) return
      timer.current = setTimeout(() => {
        isLongPress.current = true
        handle.open(triggerId)
      }, LONG_PRESS_DELAY)
    },
    onPointerUp: stopTimer,
    onPointerCancel: stopTimer,
    onPointerLeave: stopTimer,
    onContextMenu(event) {
      // Browsers open a menu of their own after a long press.
      if (isTouch.current) event.preventDefault()
    },
  } satisfies PopoverPrimitive.Trigger.Props
}

function RichTooltipTrigger({
  id,
  className,
  style,
  ...props
}: PopoverPrimitive.Trigger.Props) {
  const { popupId, isOpen, persistent } = useRichTooltip()
  const generatedId = React.useId()
  const triggerId = id ?? generatedId
  const transientProps = useTransientTrigger(triggerId)

  return (
    <PopoverPrimitive.Trigger
      data-slot="rich-tooltip-trigger"
      id={triggerId}
      aria-haspopup={undefined}
      aria-describedby={isOpen ? popupId : undefined}
      className={cn("[-webkit-touch-callout:none]", className)}
      style={style}
      {...(persistent ? props : mergeProps<"button">(transientProps, props))}
    />
  )
}

function RichTooltipContent({
  className,
  side = "bottom",
  // The corner of the tooltip meets the corner of the trigger, so that both stay visible.
  sideOffset = 0,
  align = "start",
  alignOffset = ({ anchor }) => (align === "center" ? 0 : anchor.width),
  ...props
}: Omit<PopoverPrimitive.Popup.Props, "id" | "role"> &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const { popupId, persistent } = useRichTooltip()
  const popupRef = React.useRef<HTMLDivElement>(null)

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          ref={popupRef}
          data-slot="rich-tooltip-content"
          id={popupId}
          role="tooltip"
          // Screen readers read the tooltip when it has the focus. Before, the trigger names it.
          initialFocus={(type) =>
            persistent && type === "keyboard" && popupRef.current
          }
          className={cn(
            "z-50 flex w-max max-w-[min(20rem,calc(100vw-1rem))] origin-(--transform-origin) flex-col rounded-(--corner-medium) bg-surface-container px-4 pt-3 pb-3 text-muted-foreground shadow-md forced-colors:not-focus-visible:edge outline-ring focus-visible:outline-2 has-[>[data-slot=rich-tooltip-actions]]:pb-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:duration-0",
            className
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

function RichTooltipTitle({
  className,
  ...props
}: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="rich-tooltip-title"
      // Not a heading, because it comes and goes in the outline of the page.
      render={<p />}
      className={cn("mb-1 type-title-small", className)}
      {...props}
    />
  )
}

function RichTooltipDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="rich-tooltip-description"
      className={cn(
        "type-body-medium *:[a]:text-primary *:[a]:underline *:[a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

/** Row for one or two `RichTooltipAction`s. */
function RichTooltipActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="rich-tooltip-actions"
      // The text of the first button lines up with the text above it.
      className={cn("-mx-4 mt-3 flex flex-wrap", className)}
      {...props}
    />
  )
}

/** Text button that also closes the tooltip. */
function RichTooltipAction({ ...props }: PopoverPrimitive.Close.Props) {
  return (
    <PopoverPrimitive.Close
      data-slot="rich-tooltip-action"
      render={<Button variant="ghost" />}
      {...props}
    />
  )
}

export {
  RichTooltip,
  RichTooltipAction,
  RichTooltipActions,
  RichTooltipContent,
  RichTooltipDescription,
  RichTooltipTitle,
  RichTooltipTrigger,
}
