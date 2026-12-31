"use client"

import * as React from "react"

import { cn } from "cn"

import { EyeIcon, EyeOffIcon } from "@/components/ui/icon"
import { IconButton } from "@/components/ui/icon-button"
import { TextField, type TextFieldProps } from "@/components/ui/text-field"

interface PasswordFieldProps extends Omit<
  TextFieldProps,
  "type" | "trailing" | "multiline"
> {
  /** Whether the password is visible, to control it. */
  revealed?: boolean
  /** Also called when the form is sent or reset while the password is visible. */
  onRevealedChange?: (revealed: boolean) => void
  /** Name of the button. It stays the same, because the button is announced as pressed. */
  toggleLabel?: string
}

/**
 * `TextField` for a password, with a button that shows it. Sending the form hides it again. Set
 * `autoComplete="new-password"` where people choose a password. The default is for signing in.
 */
function PasswordField({
  className,
  id,
  disabled,
  form,
  autoComplete = "current-password",
  revealed: revealedProp,
  onRevealedChange,
  toggleLabel = "Show password",
  ...props
}: PasswordFieldProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const toggleRef = React.useRef<HTMLButtonElement>(null)
  const [revealedState, setRevealedState] = React.useState(false)
  const revealed = revealedProp ?? revealedState

  function changeRevealed(next: boolean) {
    setRevealedState(next)
    onRevealedChange?.(next)
  }
  const hideRef = React.useRef(() => {})
  React.useLayoutEffect(() => {
    hideRef.current = () => changeRevealed(false)
  })

  React.useEffect(() => {
    if (!revealed) return
    const handleForm = (event: Event) => {
      if (event.target === toggleRef.current?.form) hideRef.current()
    }
    // Capturing, so that a handler of the form cannot stop the event before it gets here.
    const listeners = new AbortController()
    const options = { capture: true, signal: listeners.signal }
    document.addEventListener("submit", handleForm, options)
    document.addEventListener("reset", handleForm, options)
    return () => listeners.abort()
  }, [revealed])

  return (
    <TextField
      id={inputId}
      type={revealed ? "text" : "password"}
      // Browsers would otherwise suggest a visible password in other text fields later.
      autoComplete={revealed ? "off" : autoComplete}
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      disabled={disabled}
      form={form}
      // Edge has a button of its own.
      className={cn("[&_input::-ms-reveal]:hidden", className)}
      trailing={
        <IconButton
          ref={toggleRef}
          type="button"
          form={form}
          disabled={disabled}
          aria-label={toggleLabel}
          aria-pressed={revealed}
          aria-controls={inputId}
          // Keeps the cursor in the field, so that people can go on typing.
          onMouseDown={(event) => {
            if (document.activeElement?.id === inputId) event.preventDefault()
          }}
          onClick={() => changeRevealed(!revealed)}
        >
          {revealed ? <EyeOffIcon /> : <EyeIcon />}
        </IconButton>
      }
      {...props}
    />
  )
}

export { PasswordField }
export type { PasswordFieldProps }
