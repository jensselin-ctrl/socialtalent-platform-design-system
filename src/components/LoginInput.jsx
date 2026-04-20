/**
 * LoginInput — Floating-label input field for login / sign-up pages
 *
 * A 350×40px bordered input with a floating label. Used for Email,
 * Password, Confirm Password, First Name, Last Name, etc. on login
 * and sign-up flows (Figma nodes 595-2215, 595-2273, 595-2334,
 * 595-2359, 595-2377).
 *
 * Behaviour
 *   • When the field is empty AND not focused, the label renders
 *     inside the box at 16px Medium (black-75) — acts as placeholder.
 *   • When the field is focused OR has a value, the label floats up
 *     to sit on the top border at 10px Medium (black). A white
 *     background behind the label "cuts" the border so it appears
 *     as a classic floating-label notch.
 *   • For `type="password"` a hide/show eye icon appears on the
 *     right; clicking toggles the input between masked (dots) and
 *     plain text.
 *   • `error` + `hint` render a 10px Medium red (`#D91919`) message
 *     below the field. Pass `hint` as a ReactNode to embed a link
 *     (e.g. "account exists" flow).
 *
 * Props
 *   label         string    — REQUIRED. Floats when focused/filled, else shown as placeholder.
 *   type          "text" | "email" | "password"   default: "text"
 *   value         string    — controlled value
 *   defaultValue  string    — initial value when uncontrolled
 *   onChange      function  — (nextValue: string) => void
 *   error         boolean   — renders hint in red
 *   hint          ReactNode — message below the field (string or JSX for links)
 *   name          string    — HTML input name
 *   autoComplete  string    — forwarded to input
 *   id            string    — forwarded to input; auto-generated if omitted
 *   className     string
 *
 * Usage
 *   <LoginInput label="Email" type="email" value={email} onChange={setEmail} />
 *   <LoginInput label="Password" type="password" value={pw} onChange={setPw} />
 *   <LoginInput label="First Name" value={first} onChange={setFirst} error hint="Incorrect First Name" />
 *   <LoginInput label="Email" type="email" error hint={<>This email is already linked. Click <a href="#" className="text-link underline">here</a> to log in.</>} />
 */

import { useId, useState } from 'react'
import { HideIcon, ShowIcon } from '../Icons'

export default function LoginInput({
  label,
  type = 'text',
  value,
  defaultValue = '',
  onChange,
  error = false,
  hint = '',
  name,
  autoComplete,
  id,
  className = '',
}) {
  const autoId = useId()
  const inputId = id || `login-input-${autoId}`

  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const current = isControlled ? value : internal

  const [focused, setFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const hasValue = (current ?? '').length > 0
  const floating = focused || hasValue

  const isPassword = type === 'password'
  const effectiveType = isPassword && showPassword ? 'text' : type

  const handleChange = (e) => {
    const next = e.target.value
    if (!isControlled) setInternal(next)
    onChange?.(next)
  }

  return (
    <div
      className={[
        'relative w-[350px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* 47px-tall anchor region so the floating label sits on the top
          border. Field box itself is 40px tall, pushed down 7px to
          leave space for the floating label. */}
      <div className="relative h-[47px]">
        {/* Bordered field box (40px tall) */}
        <div className="absolute left-0 right-0 top-[7px] bottom-0 rounded-[4px] border border-black bg-white">
          <input
            id={inputId}
            name={name}
            type={effectiveType}
            value={current}
            onChange={handleChange}
            autoComplete={autoComplete}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            /* When the label is floating we want the input to look
               empty at rest; when the label is acting as a placeholder
               we want it visible inside. We hide the native value
               while the label is in placeholder position by pushing
               placeholder to "" and letting the label span handle it. */
            placeholder=""
            className={[
              'absolute left-[18px] right-[18px] top-0 bottom-0',
              'bg-transparent outline-none border-none p-0 m-0',
              'text-[16px] leading-[20px] font-medium text-black',
              // Right-pad for eye toggle on password type
              isPassword ? 'pr-[28px]' : '',
            ].filter(Boolean).join(' ')}
            aria-invalid={error || undefined}
            aria-describedby={hint ? `${inputId}-hint` : undefined}
          />

          {/* Password hide/show toggle (16px icon, 20px from right edge) */}
          {isPassword && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword(s => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-[20px] top-1/2 -translate-y-1/2 size-[16px] text-black flex items-center justify-center"
            >
              {showPassword ? <ShowIcon size={16} /> : <HideIcon size={16} />}
            </button>
          )}
        </div>

        {/* Label — two positions driven by `floating`.
            Floating: sits on the top border, 10px Medium, white bg to
            cut the border line.
            Placeholder: inside the field at left:18px, 16px Medium,
            black-75 text. */}
        <label
          htmlFor={inputId}
          className={[
            'absolute pointer-events-none select-none whitespace-nowrap',
            'transition-all duration-150',
            floating
              ? // Floating: centred on the top border (label center y = 7px)
                'top-0 left-[18px] px-[4px] bg-white text-[10px] leading-[14px] font-medium text-black'
              : // Placeholder: inside the field, vertically centred in 40px box starting at y=7
                'top-[17px] left-[18px] text-[16px] leading-[20px] font-medium text-black-75',
          ].filter(Boolean).join(' ')}
        >
          {label}
        </label>
      </div>

      {/* Hint / error text below the field (10px Medium) */}
      {hint && (
        <p
          id={`${inputId}-hint`}
          className={[
            'mt-[2px] ml-[18px]',
            'text-[10px] leading-[14px] font-medium',
            error ? 'text-stop' : 'text-black',
          ].join(' ')}
        >
          {hint}
        </p>
      )}
    </div>
  )
}
