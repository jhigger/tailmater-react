"use client"

import * as React from "react"
import { Command as CommandPrimitive, useCommandState } from "cmdk"
import { cn } from "cn"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  ArrowLeftIcon,
  CheckIcon,
  Icon,
  SearchIcon,
} from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { SearchBar } from "@/components/ui/search"

/** Where `CommandEmpty` announces its message. */
const CommandStatusContext =
  React.createContext<React.RefObject<HTMLDivElement | null> | null>(null)

/** The name of the back button. Only set inside a `CommandDialog`. */
const CommandBackLabelContext = React.createContext<string | null>(null)

/** Name it with `label`, which screen readers read for the input. */
function Command({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  const statusRef = React.useRef<HTMLDivElement>(null)

  return (
    <CommandStatusContext.Provider value={statusRef}>
      <CommandPrimitive
        data-slot="command"
        className={cn(
          "relative flex size-full flex-col overflow-hidden rounded-(--corner-extra-large) bg-surface-container-low text-popover-foreground outline-none",
          className
        )}
        {...props}
      >
        {children}
        <div ref={statusRef} role="status" className="sr-only" />
      </CommandPrimitive>
    </CommandStatusContext.Provider>
  )
}

/** In windows narrower than 600px it fills the screen, like Material's search. */
function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  backLabel = "Back",
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  /** Names the button that closes the full-screen layout. */
  backLabel?: string
  children: React.ReactNode
}) {
  const contentRef = React.useRef<HTMLDivElement>(null)

  return (
    <Dialog {...props}>
      <DialogContent
        ref={contentRef}
        // The back button comes first, but people open this to type.
        initialFocus={() =>
          contentRef.current?.querySelector<HTMLElement>(
            "[data-slot=command-input]"
          ) ?? true
        }
        className={cn(
          "gap-0 overflow-hidden bg-surface-container-low p-0 sm:max-w-140",
          "min-[600px]:top-[15dvh] min-[600px]:max-h-[66dvh] min-[600px]:min-h-60 min-[600px]:translate-y-0 min-[600px]:has-[>[data-slot=dialog-close]]:**:data-[slot=command-input-wrapper]:pe-15 min-[600px]:*:data-[slot=dialog-close]:top-4",
          "max-[600px]:inset-0 max-[600px]:max-h-none max-[600px]:max-w-none max-[600px]:translate-0 max-[600px]:rounded-none max-[600px]:pt-[env(safe-area-inset-top)] max-[600px]:*:data-[slot=dialog-close]:hidden",
          "*:data-[slot=command]:h-auto *:data-[slot=command]:min-h-0 *:data-[slot=command]:grow *:data-[slot=command]:rounded-none **:data-[slot=command-list]:max-h-none **:data-[slot=command-list]:grow",
          className
        )}
        showCloseButton={showCloseButton}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CommandBackLabelContext.Provider value={backLabel}>
          {children}
        </CommandBackLabelContext.Provider>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  const backLabel = React.useContext(CommandBackLabelContext)

  return (
    <div data-slot="command-input-wrapper" className="shrink-0 p-2">
      <SearchBar role="none" className="w-full max-w-none">
        {backLabel && (
          <DialogClose
            className="min-[600px]:hidden"
            render={<IconButton aria-label={backLabel} />}
          >
            <ArrowLeftIcon className="rtl:-scale-x-100" />
          </DialogClose>
        )}
        <SearchIcon className={cn(backLabel && "max-[600px]:hidden")} />
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "h-full min-w-0 grow bg-transparent pe-2 type-body-large caret-primary outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-38",
            className
          )}
          {...props}
        />
      </SearchBar>
    </div>
  )
}

function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-72 scroll-py-2 overflow-x-hidden overflow-y-auto overscroll-contain px-2 pb-2 outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  const ref = React.useRef<HTMLDivElement>(null)
  const statusRef = React.useContext(CommandStatusContext)
  const search = useCommandState((state) => state.search)

  // A list box may only contain options, so the message is announced from outside of it.
  React.useEffect(() => {
    const message = search ? (ref.current?.textContent ?? "") : ""
    if (statusRef?.current && statusRef.current.textContent !== message) {
      statusRef.current.textContent = message
    }
  })

  return (
    <CommandPrimitive.Empty
      ref={ref}
      data-slot="command-empty"
      aria-hidden
      className={cn(
        // On the server there are no results yet, but the items are already there.
        "px-4 py-3.5 type-body-medium text-muted-foreground has-[~[data-slot=command-group]_[data-slot=command-item],~[data-slot=command-item]]:hidden",
        className
      )}
      {...props}
    />
  )
}

/*
 * cmdk scrolls to the selected item, and to the heading above it, also when nobody uses the
 * list. The first item is selected from the start, so a page with a list would jump to it.
 */
function keepPageStill(element: HTMLElement) {
  element.scrollIntoView = (options) => {
    const root = element.closest("[cmdk-root]")
    if (root?.contains(document.activeElement)) {
      HTMLElement.prototype.scrollIntoView.call(element, options)
      return
    }
    const list = element.closest("[cmdk-list]")
    if (!list) return
    const { top, bottom } = element.getBoundingClientRect()
    const view = list.getBoundingClientRect()
    if (top < view.top) list.scrollTop -= view.top - top
    else if (bottom > view.bottom) list.scrollTop += bottom - view.bottom
  }
}

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") return ref(node)
  if (ref) ref.current = node
}

/** Adds `keepPageStill` to an item, or to the heading of a group. */
function useStillRef(ref: React.Ref<HTMLDivElement> | undefined) {
  return React.useCallback(
    (node: HTMLDivElement | null) => {
      const target = node?.hasAttribute("cmdk-group")
        ? node.querySelector<HTMLElement>("[cmdk-group-heading]")
        : node
      if (target) keepPageStill(target)

      return assignRef(ref, node)
    },
    [ref]
  )
}

function CommandGroup({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      ref={useStillRef(ref)}
      data-slot="command-group"
      className={cn(
        "overflow-hidden text-foreground **:[[cmdk-group-heading]]:flex **:[[cmdk-group-heading]]:min-h-8 **:[[cmdk-group-heading]]:items-center **:[[cmdk-group-heading]]:px-4 **:[[cmdk-group-heading]]:pt-1 **:[[cmdk-group-heading]]:type-label-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      // Not allowed in a list box. Screen readers get the groups instead.
      aria-hidden
      className={cn(
        "mx-4 my-2 h-px bg-border forced-colors:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

/** The text of an item without the names of its `Icon`s, which are text too. */
function getItemText(children: React.ReactNode): string {
  return React.Children.toArray(children)
    .map((child) => {
      if (React.isValidElement<{ children?: React.ReactNode }>(child)) {
        return child.type === Icon ? "" : getItemText(child.props.children)
      }
      return typeof child === "string" || typeof child === "number" ? child : ""
    })
    .join("")
}

function CommandItem({
  className,
  children,
  value,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  const hasIcon = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === Icon
  )

  return (
    <CommandPrimitive.Item
      ref={useStillRef(ref)}
      data-slot="command-item"
      // Otherwise "mail" would find an item with that icon, whatever it is called.
      value={value ?? ((hasIcon && getItemText(children)) || undefined)}
      className={cn(
        // Not `state-layer`: every item has `data-disabled`, even when it is "false".
        "group/command-item relative flex min-h-13 cursor-default items-center gap-3 rounded-(--corner-medium) px-4 py-2.5 type-body-large outline-none transition-colors motion-effects-fast select-none [--icon-size:1.25rem] data-selected:bg-foreground/10 forced-colors:data-selected:edge-selected data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size) [&>:is(svg,[data-slot=icon])]:text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <CheckIcon className="ms-auto hidden group-data-[checked=true]/command-item:block group-has-data-[slot=command-shortcut]/command-item:hidden" />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ms-auto type-label-large text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
