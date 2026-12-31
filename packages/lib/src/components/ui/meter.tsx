import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

import {
  progressIndicatorClassName,
  progressLabelClassName,
  progressTrackClassName,
  progressValueClassName,
} from "@/components/ui/progress-line"

/**
 * A known amount, such as used storage. It looks like a `Progress`, but screen readers announce
 * a measurement instead of a task that is under way. Name it with a `MeterLabel` or `aria-label`.
 */
function Meter({
  className,
  style,
  children,
  value,
  min = 0,
  max = 100,
  variant = "default",
  thickness = 4,
  ...props
}: MeterPrimitive.Root.Props & {
  /** `destructive` is for an amount that needs attention. Say why in text too. */
  variant?: "default" | "destructive"
  /** Height of the line in pixels. */
  thickness?: number
}) {
  return (
    <MeterPrimitive.Root
      value={value}
      min={min}
      max={max}
      data-slot="meter"
      data-variant={variant}
      className={cn("flex flex-wrap gap-3", className)}
      style={(state) => ({
        "--progress-thickness": `${thickness}px`,
        ...(typeof style === "function" ? style(state) : style),
      })}
      {...props}
    >
      {children}
      <MeterTrack
        className={cn(
          variant === "destructive" &&
            "[--primary:var(--destructive)] [--secondary:var(--destructive-container)]"
        )}
      >
        {/* A small amount shows as a dot, but nothing shows nothing. */}
        <MeterIndicator className={cn(value <= min && "min-w-0")} />
      </MeterTrack>
    </MeterPrimitive.Root>
  )
}

function MeterTrack({ className, ...props }: MeterPrimitive.Track.Props) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      className={cn(progressTrackClassName, className)}
      {...props}
    />
  )
}

function MeterIndicator({
  className,
  ...props
}: MeterPrimitive.Indicator.Props) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      className={cn(progressIndicatorClassName, className)}
      {...props}
    />
  )
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn(progressLabelClassName, className)}
      {...props}
    />
  )
}

/** The amount as a percentage, or in the `format` of the `Meter`. */
function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn(progressValueClassName, className)}
      {...props}
    />
  )
}

export { Meter, MeterTrack, MeterIndicator, MeterLabel, MeterValue }
