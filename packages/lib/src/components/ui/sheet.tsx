"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon } from "@/components/ui/icon"

type SheetLabels = { title?: string; description?: string }

interface StandardSheetContextValue {
  open: boolean
  setOpen: (open: boolean) => void
  panelId: string
  labels: SheetLabels
  setLabels: React.Dispatch<React.SetStateAction<SheetLabels>>
}

/** Only standard sheets have one. The parts of modal sheets are those of a dialog. */
const StandardSheetContext =
  React.createContext<StandardSheetContextValue | null>(null)

interface StandardSheetProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}

/*
 * Not a non-modal `Dialog`. That one is made for floating over the page: Tab goes from its end
 * back to the trigger, so nothing after it could be reached. It would also make every dialog in
 * its children a nested one, which has no scrim.
 */
function StandardSheet({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: StandardSheetProps) {
  const [openState, setOpenState] = React.useState(defaultOpen)
  const [labels, setLabels] = React.useState<SheetLabels>({})
  const open = openProp ?? openState
  const panelId = React.useId()

  const setOpen = React.useCallback(
    (next: boolean) => {
      setOpenState(next)
      onOpenChange?.(next)
    },
    [onOpenChange]
  )

  const context = React.useMemo(
    () => ({ open, setOpen, panelId, labels, setLabels }),
    [open, setOpen, panelId, labels]
  )

  return <StandardSheetContext value={context}>{children}</StandardSheetContext>
}

type SheetProps =
  | (SheetPrimitive.Root.Props & { variant?: "modal" })
  | (StandardSheetProps & {
      /**
       * `standard` puts the sheet beside the content, which stays usable, for medium and larger
       * windows. Place the `SheetContent` in a flex row, before or after the content.
       */
      variant: "standard"
    })

function Sheet(props: SheetProps) {
  if (props.variant === "standard") {
    const { variant: _variant, ...standardProps } = props
    return <StandardSheet {...standardProps} />
  }
  const { variant: _variant, ...modalProps } = props
  return <SheetPrimitive.Root data-slot="sheet" {...modalProps} />
}

function SheetTrigger({ onClick, ...props }: SheetPrimitive.Trigger.Props) {
  const sheet = React.useContext(StandardSheetContext)
  if (!sheet) {
    return (
      <SheetPrimitive.Trigger
        data-slot="sheet-trigger"
        onClick={onClick}
        {...props}
      />
    )
  }
  const { handle: _handle, payload: _payload, ...buttonProps } = props
  return (
    <ButtonPrimitive
      data-slot="sheet-trigger"
      aria-haspopup="dialog"
      aria-expanded={sheet.open}
      aria-controls={sheet.open ? sheet.panelId : undefined}
      data-sheet-panel={sheet.panelId}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) sheet.setOpen(!sheet.open)
      }}
      {...(buttonProps as ButtonPrimitive.Props)}
    />
  )
}

function SheetClose({ onClick, ...props }: SheetPrimitive.Close.Props) {
  const sheet = React.useContext(StandardSheetContext)
  if (!sheet) {
    return (
      <SheetPrimitive.Close
        data-slot="sheet-close"
        onClick={onClick}
        {...props}
      />
    )
  }
  return (
    <ButtonPrimitive
      data-slot="sheet-close"
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) sheet.setOpen(false)
      }}
      {...(props as ButtonPrimitive.Props)}
    />
  )
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

/** The element from `initialFocus` or `finalFocus`, or none when they are false. */
function focusTarget(
  value: SheetPrimitive.Popup.Props["initialFocus"],
  fallback: HTMLElement | null
) {
  const result = typeof value === "function" ? value("") : value
  if (result === false || (typeof value === "function" && !result)) return null
  if (result === undefined || result === null || result === true) {
    return fallback
  }
  return "current" in result ? result.current : result
}

interface SheetContentProps extends SheetPrimitive.Popup.Props {
  /** A standard sheet can only be on the `left` or `right`, which are swapped in RTL. */
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
  /** Keeps a side sheet 16px away from the edges. */
  detached?: boolean
  /** Line between a standard sheet and the content, or around a detached one. */
  divider?: boolean
}

function SheetCloseButton() {
  return (
    <SheetClose
      render={
        <Button
          variant="ghost"
          className="absolute end-3 top-3 text-muted-foreground"
          size="icon"
        />
      }
    >
      <XIcon />
      <span className="sr-only">Close</span>
    </SheetClose>
  )
}

function StandardSheetContent({
  sheet,
  className,
  children,
  side,
  showCloseButton,
  detached,
  divider,
  initialFocus,
  finalFocus,
  render,
  ...props
}: SheetContentProps & { sheet: StandardSheetContextValue }) {
  const { open, setOpen, panelId, labels } = sheet
  const contentRef = React.useRef<HTMLDivElement>(null)
  const wasOpenRef = React.useRef(open)
  const openerRef = React.useRef<Element>(null)

  // Not for a sheet that is open from the start, which would take the focus from the page.
  React.useLayoutEffect(() => {
    if (wasOpenRef.current === open) return
    wasOpenRef.current = open
    const content = contentRef.current
    if (open) {
      openerRef.current = document.activeElement
      focusTarget(initialFocus, content)?.focus({ preventScroll: true })
    } else if (content?.contains(document.activeElement)) {
      // Safari doesn't focus buttons that are clicked.
      const hasOpener =
        openerRef.current?.isConnected && openerRef.current !== document.body
      const opener = hasOpener
        ? openerRef.current
        : document.querySelector(`[data-sheet-panel="${panelId}"]`)
      focusTarget(finalFocus, opener as HTMLElement | null)?.focus({
        preventScroll: true,
      })
    }
  }, [open, panelId, initialFocus, finalFocus])

  const content = useRender({
    defaultTagName: "div",
    render: render as useRender.RenderProp,
    ref: contentRef,
    props: mergeProps<"div">(
      {
        role: "dialog",
        tabIndex: -1,
        "aria-labelledby": labels.title,
        "aria-describedby": labels.description,
        className: cn(
          "sticky top-0 flex max-h-dvh w-90 max-w-100 shrink-0 flex-col gap-4 overflow-x-hidden overflow-y-auto bg-background text-sm text-foreground outline-none has-[>[data-slot=sheet-close]]:*:data-[slot=sheet-header]:pe-12",
          detached &&
            "top-4 max-h-[calc(100dvh-2rem)] rounded-(--corner-large)",
          divider &&
            cn(
              "border-border",
              detached ? "border" : side === "left" ? "border-e" : "border-s"
            ),
          className as string
        ),
        onKeyDown: (event) => {
          if (event.key !== "Escape" || event.nativeEvent.isComposing) return
          event.stopPropagation()
          setOpen(false)
        },
        children: (
          <>
            {children}
            {showCloseButton && <SheetCloseButton />}
          </>
        ),
      },
      props as React.ComponentProps<"div">
    ),
    state: { slot: "sheet-content", side, detached },
  })

  // The panel gets wider and the content narrower, while the sheet inside keeps its width.
  return (
    <CollapsiblePrimitive.Root open={open} className="contents">
      <CollapsiblePrimitive.Panel
        id={panelId}
        data-slot="sheet-panel"
        className={cn(
          "flex w-(--collapsible-panel-width) shrink-0 overflow-clip transition-[width] duration-300 ease-[cubic-bezier(0,0,0,1)] data-ending-style:w-0 data-starting-style:w-0 motion-reduce:transition-none",
          side === "left" && "justify-end"
        )}
      >
        {/* The space is not a margin, because Base UI would miss the end of it in the width. */}
        <div className={cn("flex shrink-0", detached && "p-4")}>{content}</div>
      </CollapsiblePrimitive.Panel>
    </CollapsiblePrimitive.Root>
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  detached = false,
  divider = false,
  ...props
}: SheetContentProps) {
  const sheet = React.useContext(StandardSheetContext)
  if (sheet) {
    return (
      <StandardSheetContent
        sheet={sheet}
        className={className}
        side={side}
        showCloseButton={showCloseButton}
        detached={detached}
        divider={divider}
        {...props}
      >
        {children}
      </StandardSheetContent>
    )
  }
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto bg-surface-container-low text-sm text-foreground shadow-lg forced-colors:edge outline-none transition-[translate] duration-300 ease-[cubic-bezier(0,0,0,1)] has-[>[data-slot=sheet-close]]:*:data-[slot=sheet-header]:pe-12 motion-reduce:transition-none data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:max-h-[90dvh] data-[side=bottom]:rounded-t-(--corner-extra-large) data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:w-3/4 data-[side=left]:rounded-r-(--corner-large) data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:w-3/4 data-[side=right]:rounded-l-(--corner-large) data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:max-h-[90dvh] data-[side=top]:rounded-b-(--corner-extra-large) data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full data-[side=left]:sm:max-w-100 data-[side=right]:sm:max-w-100",
          detached &&
            "data-[side=left]:inset-y-4 data-[side=left]:left-4 data-[side=left]:rounded-(--corner-large) data-[side=left]:data-ending-style:translate-x-[calc(-100%-1rem)] data-[side=left]:data-starting-style:translate-x-[calc(-100%-1rem)] data-[side=right]:inset-y-4 data-[side=right]:right-4 data-[side=right]:rounded-(--corner-large) data-[side=right]:data-ending-style:translate-x-[calc(100%+1rem)] data-[side=right]:data-starting-style:translate-x-[calc(100%+1rem)]",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && <SheetCloseButton />}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-3 p-6", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-wrap gap-2 px-6 pt-4 pb-6", className)}
      {...props}
    />
  )
}

/** Title or description of a standard sheet, which names or describes it. */
function StandardSheetLabel({
  kind,
  id: idProp,
  render,
  ...props
}: useRender.ComponentProps<"h2"> & { kind: keyof SheetLabels }) {
  const setLabels = React.useContext(StandardSheetContext)?.setLabels
  const generatedId = React.useId()
  const id = idProp ?? generatedId

  React.useLayoutEffect(() => {
    setLabels?.((labels) => ({ ...labels, [kind]: id }))
    return () => setLabels?.((labels) => ({ ...labels, [kind]: undefined }))
  }, [setLabels, kind, id])

  return useRender({
    defaultTagName: kind === "title" ? "h2" : "p",
    render,
    props: { id, ...props },
    state: { slot: `sheet-${kind}` },
  })
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  const isStandard = React.useContext(StandardSheetContext) !== null
  const titleClassName = cn("text-[1.375rem] leading-7 font-normal", className)
  if (isStandard) {
    return (
      <StandardSheetLabel
        kind="title"
        className={titleClassName}
        {...(props as useRender.ComponentProps<"h2">)}
      />
    )
  }
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={titleClassName}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  const isStandard = React.useContext(StandardSheetContext) !== null
  const descriptionClassName = cn(
    "text-sm tracking-[0.25px] text-muted-foreground",
    className
  )
  if (isStandard) {
    return (
      <StandardSheetLabel
        kind="description"
        className={descriptionClassName}
        {...(props as useRender.ComponentProps<"h2">)}
      />
    )
  }
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={descriptionClassName}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
export type { SheetContentProps, SheetProps }
