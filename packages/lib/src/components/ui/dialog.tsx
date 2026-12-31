"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon } from "@/components/ui/icon"

/**
 * Set inside a full-screen dialog. Its header and footer are bars in compact windows, narrower
 * than 600px, and those of a basic dialog in larger ones.
 */
const FullscreenDialogContext = React.createContext<{
  hasCloseButton: boolean
} | null>(null)

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      // Base UI leaves out the scrim of a dialog that opens from another one.
      forceRender
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/50 duration-200 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:duration-0",
        className
      )}
      {...props}
    />
  )
}

const dialogContentVariants = cva(
  "group/dialog-content fixed z-50 flex flex-col gap-4 overflow-y-auto bg-surface-container-high p-6 text-sm text-foreground forced-colors:edge duration-200 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:duration-0",
  {
    variants: {
      variant: {
        default:
          "has-[>[data-slot=dialog-close]]:*:data-[slot=dialog-header]:pe-12 top-1/2 left-1/2 max-h-[calc(100dvh-3rem)] w-full max-w-[calc(100%-3rem)] -translate-x-1/2 -translate-y-1/2 rounded-(--corner-extra-large) shadow-lg sm:max-w-[480px] data-open:zoom-in-95 data-closed:zoom-out-95",
        // Scrolling to a focused field leaves room for the bars.
        fullscreen:
          "top-1/2 left-1/2 max-h-[calc(100dvh-3rem)] w-full max-w-[min(35rem,calc(100%-3rem))] -translate-x-1/2 -translate-y-1/2 rounded-(--corner-extra-large) shadow-lg data-open:zoom-in-95 data-closed:zoom-out-95 max-[600px]:inset-0 max-[600px]:max-h-none max-[600px]:max-w-none max-[600px]:translate-none max-[600px]:scroll-py-18 max-[600px]:rounded-none max-[600px]:pt-0 max-[600px]:shadow-none max-[600px]:data-open:slide-in-from-bottom-8 max-[600px]:data-open:zoom-in-100 max-[600px]:data-closed:slide-out-to-bottom-8 max-[600px]:data-closed:zoom-out-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function DialogContent({
  className,
  children,
  variant,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props &
  VariantProps<typeof dialogContentVariants> & {
    showCloseButton?: boolean
  }) {
  const isFullscreen = variant === "fullscreen"
  const closeButton = showCloseButton && (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      render={
        <Button
          variant="ghost"
          className={cn(
            "absolute end-3 top-3 text-muted-foreground",
            isFullscreen &&
              "max-[600px]:fixed max-[600px]:start-4 max-[600px]:end-auto max-[600px]:top-2 max-[600px]:z-20 max-[600px]:text-foreground"
          )}
          size="icon"
        />
      }
    >
      <XIcon />
      <span className="sr-only">Close</span>
    </DialogPrimitive.Close>
  )

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(dialogContentVariants({ variant, className }))}
        {...props}
      >
        <FullscreenDialogContext.Provider
          value={isFullscreen ? { hasCloseButton: showCloseButton } : null}
        >
          {/* It starts the bar of a full-screen dialog, so it also comes first for the keyboard. */}
          {isFullscreen && closeButton}
          {children}
          {!isFullscreen && closeButton}
        </FullscreenDialogContext.Provider>
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({
  className,
  divider = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Line between the header and the content. */
  divider?: boolean
}) {
  const fullscreen = React.useContext(FullscreenDialogContext)
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "flex flex-col gap-4",
        divider && "border-b border-border pb-4",
        fullscreen &&
          "max-[600px]:sticky max-[600px]:top-0 max-[600px]:z-10 max-[600px]:-mx-6 max-[600px]:grid max-[600px]:min-h-14 max-[600px]:shrink-0 max-[600px]:grid-cols-[minmax(0,1fr)_auto] max-[600px]:items-center max-[600px]:gap-x-2 max-[600px]:gap-y-0 max-[600px]:bg-surface-container-high max-[600px]:ps-6 max-[600px]:pe-2 max-[600px]:pb-0 max-[600px]:*:data-[slot=dialog-description]:col-span-2 max-[600px]:*:data-[slot=dialog-description]:pe-4 max-[600px]:*:data-[slot=dialog-description]:pb-4 max-[600px]:*:data-[slot=dialog-title]:py-2 max-[600px]:*:data-[slot=dialog-title]:text-[1.375rem] max-[600px]:*:data-[slot=dialog-title]:leading-7",
        fullscreen?.hasCloseButton &&
          "min-[600px]:pe-12 max-[600px]:*:data-[slot=dialog-title]:ms-8",
        className
      )}
      {...props}
    />
  )
}

/**
 * Text button at the end of the bar of a full-screen dialog, for example to save. Larger windows
 * show the `DialogFooter` instead, so repeat the action there.
 */
function DialogHeaderAction({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size">) {
  const fullscreen = React.useContext(FullscreenDialogContext)
  if (!fullscreen) return null
  return (
    <Button
      data-slot="dialog-header-action"
      variant="ghost"
      className={cn("col-start-2 row-start-1 min-[600px]:hidden", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  const fullscreen = React.useContext(FullscreenDialogContext)
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "mt-2 flex flex-wrap justify-end gap-2",
        // `sticky` stays inside the padding of the dialog, so the bar has to reach past it.
        fullscreen &&
          "max-[600px]:sticky max-[600px]:-bottom-6 max-[600px]:z-10 max-[600px]:-mx-6 max-[600px]:mt-auto max-[600px]:-mb-6 max-[600px]:min-h-14 max-[600px]:shrink-0 max-[600px]:items-center max-[600px]:bg-surface-container-high max-[600px]:px-6 max-[600px]:py-2 max-[600px]:group-has-data-[slot=dialog-header-action]/dialog-content:hidden",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-2xl leading-8 font-normal", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm tracking-[0.25px] text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogHeaderAction,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
