import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cva } from "class-variance-authority"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/ui/icon"

/*
 * Material has no navigation menu. The bar looks like its text buttons, with the indicator of a
 * navigation bar for the current page, and the panel has the container and motion of its menus.
 */

/**
 * The links at the top of a website, some of which open a panel with more links. Name it with
 * `aria-label` when a page has several navigation landmarks. In an app, use a `NavigationRail`
 * or `NavigationBar` instead.
 */
function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: NavigationMenuPrimitive.List.Props) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        // Leaves 8px between the 48px touch targets.
        "flex flex-1 list-none items-center justify-center gap-1 pointer-coarse:gap-2",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: NavigationMenuPrimitive.Item.Props) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

/** Also for a `NavigationMenuLink` in the bar, next to the triggers. */
const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger relative inline-flex h-10 w-max cursor-pointer items-center justify-center gap-1 rounded-full px-4 py-0 type-label-large whitespace-nowrap text-muted-foreground outline-ring transition-[background-color,color] motion-effects-default select-none state-layer focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:text-foreground/38 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground forced-colors:aria-[current=page]:highlight data-popup-open:bg-secondary data-popup-open:text-secondary-foreground pointer-coarse:before:absolute pointer-coarse:before:inset-x-0 pointer-coarse:before:-inset-y-1"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "pe-3", className)}
      {...props}
    >
      {children}
      <ChevronDownIcon className="size-4.5 transition-[rotate] motion-effects-fast group-data-popup-open/navigation-menu-trigger:rotate-180 motion-reduce:transition-none" />
    </NavigationMenuPrimitive.Trigger>
  )
}

/** Set its width with `className`. In small windows it gets as narrow as the window. */
function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        // When moving to another item, its content follows from the same side.
        "h-full w-auto max-w-(--available-width) p-2 transition-[opacity,translate] motion-spatial-fast ease-(--motion-effects-default-easing) data-ending-style:opacity-0 data-ending-style:data-activation-direction=left:translate-x-1/2 data-ending-style:data-activation-direction=right:-translate-x-1/2 data-starting-style:opacity-0 data-starting-style:data-activation-direction=left:-translate-x-1/2 data-starting-style:data-activation-direction=right:translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

/** The panel. `NavigationMenu` already has one. */
function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  collisionPadding = 16,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        className={cn(
          // `before` fills the space below the bar, so that the panel stays open on the way there.
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] motion-spatial-fast ease-(--motion-effects-default-easing) before:absolute before:inset-x-0 data-instant:transition-none data-[side=bottom]:before:-top-2 data-[side=bottom]:before:h-2 data-[side=top]:before:-bottom-2 data-[side=top]:before:h-2",
          className
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup
          data-slot="navigation-menu-popup"
          className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-(--corner-large) bg-surface-container-low text-popover-foreground shadow-md forced-colors:edge transition-[opacity,width,height,scale] outline-none motion-spatial-fast ease-(--motion-effects-default-easing) data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:motion-effects-fast data-starting-style:scale-90 data-starting-style:opacity-0"
        >
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}

/**
 * Pass your router's link as `render`. `active` marks the current page, which router links that
 * set `aria-current="page"` do themselves. In the bar, add `navigationMenuTriggerStyle()`.
 */
function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "relative flex items-center gap-3 rounded-(--corner-medium) p-3 type-body-medium outline-ring transition-[background-color,color] motion-effects-default state-layer focus-visible:outline-2 aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground forced-colors:aria-[current=page]:highlight in-data-[slot=navigation-menu-content]:focus-visible:-outline-offset-2 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

/** Goes in a `NavigationMenuTrigger`, to point at the open panel. */
function NavigationMenuIndicator({
  className,
  ...props
}: NavigationMenuPrimitive.Icon.Props) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "absolute inset-x-0 top-full z-1 hidden h-2 items-end justify-center overflow-hidden data-popup-open:flex",
        className
      )}
      {...props}
    >
      <span className="relative top-1 size-2 rotate-45 rounded-tl-xs bg-surface-container-low" />
    </NavigationMenuPrimitive.Icon>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
}
