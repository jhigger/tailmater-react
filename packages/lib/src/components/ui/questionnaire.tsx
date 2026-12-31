"use client"

import * as React from "react"
import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire"
import { cn } from "cn"

import { buttonVariants, type Button } from "@/components/ui/button"
import { CheckIcon } from "@/components/ui/icon"

/**
 * Form that asks one question at a time. The answers are in its form data, by the `name` of the
 * `QuestionnaireItem`s.
 */
function Questionnaire({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Root>) {
  return (
    <QuestionnairePrimitive.Root
      data-slot="questionnaire"
      className={cn("flex w-full min-w-0 flex-col gap-6", className)}
      {...props}
    />
  )
}

/** The number of the question, above a line like that of `Progress`. */
function QuestionnaireProgress({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Progress>) {
  return (
    <QuestionnairePrimitive.Progress
      data-slot="questionnaire-progress"
      className={cn(
        "flex min-h-[1lh] w-full flex-col gap-2 type-label-medium text-muted-foreground tabular-nums",
        className
      )}
      render={({ children, ...progressProps }, { current, total }) => (
        <div {...progressProps}>
          <span>{children as React.ReactNode}</span>
          <span
            aria-hidden
            data-slot="questionnaire-progress-track"
            className="flex h-1 w-full *:rounded-full *:transition-[flex-grow] *:motion-effects-slow motion-reduce:*:transition-none"
          >
            <span
              className="bg-primary forced-colors:bg-[CanvasText]"
              style={{ flexGrow: current }}
            />
            <span
              className="relative ms-1 bg-secondary forced-colors:edge after:absolute after:inset-y-0 after:end-0 after:w-1 after:rounded-full after:bg-primary forced-colors:after:bg-[CanvasText] data-full:ms-0 data-full:after:hidden"
              data-full={current === total || undefined}
              style={{ flexGrow: total - current }}
            />
          </span>
        </div>
      )}
      {...props}
    />
  )
}

function QuestionnaireItem({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Item>) {
  return (
    <QuestionnairePrimitive.Item
      data-slot="questionnaire-item"
      className={cn(
        "flex min-w-0 flex-col gap-4 border-0 p-0 outline-none",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Title>) {
  return (
    <QuestionnairePrimitive.Title
      data-slot="questionnaire-title"
      className={cn(
        // The gap of the item does not apply to a legend.
        "mb-1 type-title-large text-pretty [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Description>) {
  return (
    <QuestionnairePrimitive.Description
      data-slot="questionnaire-description"
      className={cn(
        "type-body-medium text-pretty text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireChoices({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choices>) {
  return (
    <QuestionnairePrimitive.Choices
      data-slot="questionnaire-choices"
      className={cn(
        "group/questionnaire-choices grid min-w-0 gap-2",
        className
      )}
      {...props}
    />
  )
}

/** A radio button, or a checkbox when the `QuestionnaireItem` is `multiple`. */
function QuestionnaireChoice({
  children,
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Choice>) {
  return (
    <QuestionnairePrimitive.Choice
      data-slot="questionnaire-choice"
      className={cn(
        "group/questionnaire-choice state-layer relative flex min-h-14 cursor-pointer items-start gap-4 rounded-(--corner-large) border border-border px-4 py-3.5 text-start type-body-large outline-ring transition-colors motion-effects-fast select-none has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-offset-2 has-[>input:focus-visible]:after:opacity-10 data-checked:border-secondary data-checked:bg-secondary data-checked:text-secondary-foreground data-disabled:pointer-events-none data-disabled:opacity-38 data-invalid:border-destructive",
        className
      )}
      {...props}
    >
      <QuestionnairePrimitive.ChoiceInput
        data-slot="questionnaire-choice-input"
        className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      />
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        // The sizes of `RadioGroupItem` and `Checkbox`, in the middle of the first line.
        className="pointer-events-none relative my-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-muted-foreground transition-colors motion-effects-fast group-data-checked/questionnaire-choice:border-primary group-data-invalid/questionnaire-choice:border-destructive group-data-[type=checkbox]/questionnaire-choice:m-[3px_1px] group-data-[type=checkbox]/questionnaire-choice:size-4.5 group-data-[type=checkbox]/questionnaire-choice:rounded-[2px] group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:bg-primary"
      >
        <span
          data-slot="questionnaire-choice-indicator-dot"
          className="hidden size-2.5 rounded-full bg-primary group-data-checked/questionnaire-choice:block group-data-[type=checkbox]/questionnaire-choice:hidden forced-colors:bg-[CanvasText]"
        />
        <CheckIcon
          data-slot="questionnaire-choice-indicator-check"
          className="hidden size-4 shrink-0 text-primary-foreground group-data-checked/questionnaire-choice:block group-data-[type=radio]/questionnaire-choice:hidden"
        />
      </span>
      <QuestionnairePrimitive.ChoiceLabel
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col"
      >
        {children}
      </QuestionnairePrimitive.ChoiceLabel>
      <QuestionnairePrimitive.ChoiceShortcut
        data-slot="questionnaire-choice-shortcut"
        // Looks like a `Kbd`. Touch screens have no keys.
        className="pointer-events-none my-0.5 ms-auto hidden h-5 min-w-5 shrink-0 items-center justify-center rounded-(--corner-extra-small) bg-foreground/10 px-1 text-xs font-medium tracking-normal text-muted-foreground group-data-[shortcut]/questionnaire-choice:inline-flex pointer-coarse:hidden!"
      />
    </QuestionnairePrimitive.Choice>
  )
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("type-body-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Answer in people's own words. Name it with an `aria-label` when it is not the only answer. */
function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Input>) {
  return (
    <div
      data-slot="questionnaire-input-wrapper"
      className="group/questionnaire-input relative w-full min-w-0"
    >
      <QuestionnairePrimitive.Input
        data-slot="questionnaire-input"
        className={cn(
          // Looks like `Input`.
          "h-14 w-full min-w-0 rounded-(--corner-large) border border-input bg-transparent px-4 text-base outline-ring transition-colors motion-effects-fast placeholder:text-muted-foreground hover:bg-foreground/8 focus-visible:outline-2 focus-visible:-outline-offset-2 disabled:pointer-events-none disabled:opacity-38 aria-invalid:border-destructive aria-invalid:outline-destructive",
          className
        )}
        {...props}
      />
    </div>
  )
}

/** Shows up when people go on without an answer. Give it your own text to translate it. */
function QuestionnaireError({
  className,
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Error>) {
  return (
    <QuestionnairePrimitive.Error
      data-slot="questionnaire-error"
      className={cn("type-body-medium text-destructive", className)}
      {...props}
    />
  )
}

function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        "grid min-h-10 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
        className
      )}
      {...props}
    />
  )
}

function QuestionnairePrevious({
  children,
  className,
  size = "default",
  variant = "outline",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Previous> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Previous
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-1 row-start-1 justify-self-start",
        className
      )}
      {...props}
    >
      {children ?? "Previous"}
    </QuestionnairePrimitive.Previous>
  )
}

/** Only shows for questions that are not `required`. */
function QuestionnaireSkip({
  children,
  className,
  size = "default",
  variant = "ghost",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Skip> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Skip
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-2 row-start-1 justify-self-end",
        className
      )}
      {...props}
    >
      {children ?? "Skip"}
    </QuestionnairePrimitive.Skip>
  )
}

function QuestionnaireNext({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Next> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Next
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 justify-self-end",
        className
      )}
      {...props}
    >
      {children ?? "Next"}
    </QuestionnairePrimitive.Next>
  )
}

/** Takes the place of `QuestionnaireNext` at the last question. */
function QuestionnaireSubmit({
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<typeof QuestionnairePrimitive.Submit> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">) {
  return (
    <QuestionnairePrimitive.Submit
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 justify-self-end",
        className
      )}
      {...props}
    >
      {children ?? "Submit"}
    </QuestionnairePrimitive.Submit>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
}
