import * as React from "react"

import { cn } from "cn"

interface IconProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** Material Symbols ligature, e.g. `"add"`. */
  children: string
  /** Use the filled style. */
  filled?: boolean
}

/**
 * Material Symbols icon. Needs the "Material Symbols Outlined" variable font on the page.
 * Always hidden from assistive technology: name the control that contains it instead.
 */
function Icon({ className, children, filled, style, ...props }: IconProps) {
  return (
    <span
      data-slot="icon"
      translate="no"
      className={cn(
        "inline-block size-[1em] shrink-0 overflow-hidden text-[length:var(--icon-size,1.5rem)] font-normal tracking-normal whitespace-nowrap normal-case select-none [direction:ltr] [font-feature-settings:'liga']",
        className
      )}
      style={{
        // Not a class: overriding the size with `text-*` would reset the line height too.
        lineHeight: 1,
        fontFamily: '"Material Symbols Outlined"',
        fontVariationSettings: `"FILL" ${filled ? 1 : "var(--icon-fill, 0)"}, "wght" 400, "GRAD" 0, "opsz" 24`,
        ...style,
      }}
      {...props}
      aria-hidden
    >
      {children}
    </span>
  )
}

/*
 * Icons the components draw themselves. They carry the names that shadcn/ui imports from
 * lucide-react, so its files work here by changing only the import. They are inline SVG, so
 * a checkbox or close button never depends on the icon font having loaded.
 */
function createIcon(path: string) {
  return function SvgIcon(props: React.ComponentProps<"svg">) {
    return (
      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
        // High contrast themes change the color of text, but not of SVG.
        className={cn("forced-colors:text-inherit!", props.className)}
        aria-hidden
      >
        <path d={path} />
      </svg>
    )
  }
}

const ArrowDownIcon = createIcon(
  "M11 4v12.17l-5.59-5.59L4 12l8 8 8-8-1.41-1.41L13 16.17V4z"
)
const ArrowLeftIcon = createIcon(
  "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
)
const CalendarIcon = createIcon(
  "M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"
)
const CheckIcon = createIcon(
  "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
)
const CopyIcon = createIcon(
  "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z"
)
const EyeIcon = createIcon(
  "M12 6c3.79 0 7.17 2.13 8.82 5.5C19.17 14.87 15.79 17 12 17s-7.17-2.13-8.82-5.5C4.83 8.13 8.21 6 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4zm0 5c1.38 0 2.5 1.12 2.5 2.5S13.38 14 12 14s-2.5-1.12-2.5-2.5S10.62 9 12 9m0-2c-2.48 0-4.5 2.02-4.5 4.5S9.52 16 12 16s4.5-2.02 4.5-4.5S14.48 7 12 7z"
)
const EyeOffIcon = createIcon(
  "M12 6c3.79 0 7.17 2.13 8.82 5.5-.59 1.22-1.42 2.27-2.41 3.12l1.41 1.41c1.39-1.23 2.49-2.77 3.18-4.53C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l1.65 1.65C10.66 6.09 11.32 6 12 6zm-1.07 1.14L13 9.21c.57.25 1.03.71 1.28 1.28l2.07 2.07c.08-.34.14-.7.14-1.07C16.5 9.01 14.48 7 12 7c-.37 0-.72.05-1.07.14zM2.01 3.87l2.68 2.68C3.06 7.83 1.77 9.53 1 11.5 2.73 15.89 7 19 12 19c1.52 0 2.98-.29 4.32-.82l3.42 3.42 1.41-1.41L3.42 2.45 2.01 3.87zm7.5 7.5l2.61 2.61c-.04.01-.08.02-.12.02-1.38 0-2.5-1.12-2.5-2.5 0-.05.01-.08.01-.13zm-3.4-3.4l1.75 1.75c-.23.55-.36 1.15-.36 1.78 0 2.48 2.02 4.5 4.5 4.5.63 0 1.23-.13 1.77-.36l.98.98c-.88.24-1.8.38-2.75.38-3.79 0-7.17-2.13-8.82-5.5.7-1.43 1.72-2.61 2.93-3.53z"
)
const MenuIcon = createIcon("M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z")
const MenuOpenIcon = createIcon(
  "M3 18h13v-2H3v2zm0-5h10v-2H3v2zm0-7v2h13V6H3zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5 5 5L21 15.59z"
)
const MinusIcon = createIcon("M19 13H5v-2h14z")
const MoreHorizontalIcon = createIcon(
  "M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
)
const MoreVerticalIcon = createIcon(
  "M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"
)
const PlusIcon = createIcon("M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z")
const XIcon = createIcon(
  "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
)
const ChevronDownIcon = createIcon(
  "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
)
// Lucide has no filled arrow, so this one keeps its Material name.
const ArrowDropDownIcon = createIcon("m7 10 5 5 5-5z")
const ChevronUpIcon = createIcon(
  "m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"
)
const ChevronLeftIcon = createIcon(
  "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"
)
const ChevronRightIcon = createIcon(
  "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
)
const CircleCheckIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
)
const InfoIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
)
const TriangleAlertIcon = createIcon(
  "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"
)
const OctagonXIcon = createIcon(
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
)
const KeyboardIcon = createIcon(
  "M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z"
)
const ClockIcon = createIcon(
  "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm3.3 14.71L11 12.41V7h2v4.59l3.71 3.71-1.42 1.41z"
)
const PencilIcon = createIcon(
  "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
)
// Lucide has no such icon, so this one keeps its Material name.
const SearchIcon = createIcon(
  "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
)
const SwipeVerticalIcon = createIcon(
  "M1 3.5h2.02C1.13 5.82 0 8.78 0 12s1.13 6.18 3.02 8.5H1V22h5v-5H4.5v2.91c-1.86-2.11-3-4.88-3-7.91s1.14-5.79 3-7.91V7H6V2H1v1.5zm12.85 8.12-2.68-5.37c-.37-.74-1.27-1.04-2.01-.67-.75.38-1.05 1.28-.68 2.02l4.81 9.6-3.24.8c-.33.09-.59.33-.7.66L9 19.78l6.19 2.25c.5.17 1.28.02 1.75-.22l5.51-2.75c.89-.45 1.32-1.48 1-2.42l-1.43-4.27c-.27-.82-1.04-1.37-1.9-1.37h-4.56c-.31 0-.62.07-.89.21l-.82.41"
)
const Loader2Icon = createIcon(
  "M12 4V2C6.48 2 2 6.48 2 12h2c0-4.42 3.58-8 8-8z"
)

export {
  Icon,
  ArrowDownIcon,
  ArrowDropDownIcon,
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleCheckIcon,
  ClockIcon,
  CopyIcon,
  InfoIcon,
  KeyboardIcon,
  Loader2Icon,
  EyeIcon,
  EyeOffIcon,
  MenuIcon,
  MenuOpenIcon,
  MinusIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PlusIcon,
  OctagonXIcon,
  PencilIcon,
  SearchIcon,
  SwipeVerticalIcon,
  TriangleAlertIcon,
  XIcon,
}
export type { IconProps }
