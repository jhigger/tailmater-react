import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const alertVariants = cva(
  "group/alert relative grid w-full grid-cols-[auto_minmax(0,1fr)_auto] rounded-(--corner-large) p-4 text-start forced-colors:edge *:data-[slot=icon]:col-start-1 *:data-[slot=icon]:row-span-2 *:[svg]:col-start-1 *:[svg]:row-span-2 *:[svg:not([class*='size-'])]:size-6",
  {
    variants: {
      variant: {
        default:
          "bg-surface-container-high text-foreground *:data-[slot=icon]:text-primary *:[svg]:text-primary",
        destructive:
          "bg-destructive-container text-foreground *:data-[slot=alert-title]:text-destructive *:data-[slot=icon]:text-destructive *:[svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** Message that stays on the page. Screen readers announce one that appears while they read. */
function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 type-title-medium [:is(svg,[data-slot=icon])~&]:ms-4 [&_a]:underline [&_a]:underline-offset-3",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 type-body-medium [:is(svg,[data-slot=icon])~&]:ms-4 text-pretty [[data-slot=alert-title]+&]:mt-1 [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        // Below the text in small windows, where it would leave too little space for it.
        "col-span-2 col-start-2 -mb-2 justify-self-end sm:col-span-1 sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:ms-4 sm:mb-0 sm:self-center",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertAction, AlertDescription, AlertTitle }
