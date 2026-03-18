/**
 * Checkbox — Small form control
 *
 * Props:
 *   checked         boolean  — controlled checked state       default: false
 *   indeterminate   boolean  — indeterminate (–) state        default: false
 *   disabled        boolean                                   default: false
 *   onChange        function — (e) => void
 *   label           string   — optional visible label
 *   ariaLabel       string   — required if no label (WCAG 4.1.2)
 *   id              string   — ties label to input
 *   className       string
 *
 * States:
 *   unchecked    → white bg, black border; hover → emerald border
 *   checked      → emerald bg + border, white checkmark
 *   indeterminate → emerald bg + border, white dash
 *   disabled     → opacity-40, pointer-events-none
 */

import { useRef, useEffect } from 'react'

export default function Checkbox({
  checked = false,
  indeterminate = false,
  disabled = false,
  onChange,
  label,
  ariaLabel,
  id,
  className = '',
}) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  const isActive = checked || indeterminate

  const boxClass = [
    'inline-flex items-center justify-center shrink-0',
    'w-4 h-4 rounded-[2px] border border-solid transition-colors',
    isActive
      ? 'bg-emerald border-emerald'
      : 'bg-white border-black group-hover:border-emerald',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-black',
  ].join(' ')

  return (
    <label
      className={[
        'group inline-flex items-center gap-2',
        disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="relative inline-flex">
        <input
          ref={inputRef}
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange ?? (() => {})}
          disabled={disabled}
          aria-label={!label ? ariaLabel : undefined}
          className="sr-only peer"
        />
        <span className={boxClass} aria-hidden="true">
          {checked && !indeterminate && (
            <svg viewBox="0 0 10 8" width="10" height="8" fill="none" aria-hidden="true">
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {indeterminate && (
            <svg viewBox="0 0 8 2" width="8" height="2" fill="none" aria-hidden="true">
              <path
                d="M0 1H8"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      </span>
      {label && (
        <span className="text-body font-regular text-black select-none">
          {label}
        </span>
      )}
    </label>
  )
}
