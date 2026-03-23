/**
 * CheckItem — Labeled select option row (checkbox or radio)
 *
 * Props:
 *   label           string   — visible label text
 *   type            string   — 'checkbox' | 'radio'              default: 'checkbox'
 *   size            string   — 'default' (12px) | 'big' (16px)   default: 'default'
 *   checked         boolean  — controlled checked state           default: false
 *   indeterminate   boolean  — indeterminate (–) state (checkbox only) default: false
 *   disabled        boolean                                       default: false
 *   onChange        function — (e) => void
 *   name            string   — radio group name (radio only)
 *   value           string   — radio value (radio only)
 *   ariaLabel       string   — overrides label for aria
 *   id              string   — ties label to input
 *   className       string
 */

import { useRef, useEffect } from 'react'

export default function CheckItem({
  label = '',
  type = 'checkbox',
  size = 'default',
  checked = false,
  indeterminate = false,
  disabled = false,
  onChange,
  name,
  value,
  ariaLabel,
  id,
  className = '',
}) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (type === 'checkbox' && inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate, type])

  const isRadio = type === 'radio'
  const isActive = checked || indeterminate

  const controlClass = isRadio
    ? [
        'inline-flex items-center justify-center shrink-0 rounded-full bg-white',
        'w-4 h-4 border border-solid transition-colors',
        checked ? 'border-emerald' : 'border-black group-hover:border-emerald',
        'peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-black',
      ].join(' ')
    : [
        'inline-flex items-center justify-center shrink-0',
        'w-4 h-4 rounded-[2px] border border-solid transition-colors',
        isActive ? 'bg-emerald border-emerald' : 'bg-white border-black group-hover:border-emerald',
        'peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-black',
      ].join(' ')

  const labelTextClass = size === 'big' ? 'text-semi font-medium' : 'text-xs-semi font-medium'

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
          type={type}
          id={id}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange ?? (() => {})}
          disabled={disabled}
          aria-label={ariaLabel || label}
          className="sr-only peer"
        />
        <span className={controlClass} aria-hidden="true">
          {isRadio && checked && (
            <span className="w-3 h-3 rounded-full bg-emerald" />
          )}
          {!isRadio && checked && !indeterminate && (
            <svg viewBox="0 0 10 8" width="10" height="8" fill="none" aria-hidden="true">
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {!isRadio && indeterminate && (
            <svg viewBox="0 0 8 2" width="8" height="2" fill="none" aria-hidden="true">
              <path d="M0 1H8" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </span>
      <span className={`${labelTextClass} text-black select-none whitespace-nowrap`}>
        {label}
      </span>
    </label>
  )
}
