/*
 * The look that `Progress` and `Meter` share. Not in either of them, because the strings of a
 * file with "use client" can't be used in a server component.
 */

const progressTrackClassName = [
  "@container relative flex h-[var(--progress-thickness,4px)] w-full items-center",
  // Browsers would keep animating it out of view, which slows down the whole page.
  "[content-visibility:auto]",
  // Marks the end of the track, which has little contrast with the page.
  "not-data-indeterminate:after:absolute not-data-indeterminate:after:end-[calc((var(--progress-thickness,4px)-4px)/2)] not-data-indeterminate:after:size-1 not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-primary",
  // High contrast themes remove other background colors, which are all there is to see here.
  "not-data-indeterminate:forced-colors:after:bg-[CanvasText]",
].join(" ")

const progressIndicatorClassName = [
  "relative h-full min-w-[var(--progress-thickness,4px)] rounded-full bg-primary transition-all data-indeterminate:w-full data-indeterminate:bg-transparent",
  // The rest of the track, 4px away from the indicator.
  "not-data-indeterminate:after:absolute not-data-indeterminate:after:inset-y-0 not-data-indeterminate:after:start-[calc(100%+min(100%,4px))] not-data-indeterminate:after:w-[calc(100cqw-100%-min(100%,4px))] not-data-indeterminate:after:rounded-full not-data-indeterminate:after:bg-secondary",
  // Without colors, the rest of the track is thinner to tell it apart.
  "not-data-indeterminate:forced-colors:bg-[CanvasText] not-data-indeterminate:forced-colors:after:inset-y-[calc(50%-0.5px)] not-data-indeterminate:forced-colors:after:bg-[CanvasText]",
].join(" ")

const progressLabelClassName = "text-sm font-medium"

const progressValueClassName =
  "ms-auto text-sm text-muted-foreground tabular-nums"

export {
  progressTrackClassName,
  progressIndicatorClassName,
  progressLabelClassName,
  progressValueClassName,
}
