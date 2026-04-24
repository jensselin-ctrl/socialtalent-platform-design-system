/**
 * TextInput — Text input field with label and hint
 *
 * Supports single-line input, multi-line textarea, and password modes.
 * Optional label above and hint text below the field.
 *
 * Variants:
 *   - text:      Single-line input (42px height, rounded-[4px])
 *   - textarea:  Multi-line area (min-height 120px, rounded-[8px])
 *   - password:  Single-line with show/hide toggle
 *
 * Props:
 *   type          'text' | 'textarea' | 'password'  default: 'text'
 *   value         string    — controlled input value
 *   onChange      function  — (nextValue: string) => void
 *   placeholder   string    — placeholder text                    default: 'Enter Text Here'
 *   label         string    — optional label above the field
 *   hint          string    — optional hint text below the field
 *   error         boolean   — error state: hint text turns red (stop) for
 *                              validation errors (missing required field,
 *                              wrong password, invalid email, etc.)
 *   disabled      boolean   — disabled state (grey bg, muted border)
 *   minHeight     number    — textarea minimum height in px       default: 120
 *   maxHeight     number    — textarea max height (scroll after)  default: none
 *   width         number | string — default: 628. Pass a smaller value
 *                                    (or "100%") when nesting inside a
 *                                    narrower container than the default.
 *   className     string
 */

import { useRef, useState, useCallback, useEffect } from 'react'
import { HideIcon, ShowIcon } from '../Icons'
import Scrollbar from './Scrollbar'

export default function TextInput({
  type = 'text',
  value = '',
  onChange,
  placeholder = 'Enter Text Here',
  label = '',
  hint = '',
  error = false,
  disabled = false,
  minHeight = 120,
  maxHeight,
  width = 628,
  className = '',
}) {
  const isTextarea = type === 'textarea'
  const isPassword = type === 'password'
  const [showPassword, setShowPassword] = useState(false)
  const inputRef = useRef(null)
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const hasOverflow = el.scrollHeight > el.clientHeight
    setOverflows(hasOverflow)
    if (hasOverflow) {
      const progress = el.scrollTop / (el.scrollHeight - el.clientHeight)
      const thumbRatio = el.clientHeight / el.scrollHeight
      setScrollState({ progress, thumbRatio })
    }
  }, [])

  useEffect(() => {
    updateScroll()
  }, [value, updateScroll])

  // Per Figma (node 4799-1300):
  //   • Single-line (Small area)  → DemiBold 14/18 for both value and placeholder
  //   • Multi-line (Large area)   → Regular 14/18 for both value and placeholder
  // Weight is applied per-variant below so the two kinds don't cross-wire.
  const fieldClasses = [
    'w-full bg-transparent outline-none border-none p-0 resize-none',
    'text-sm text-black leading-[18px]',
    'placeholder:text-black-50',
    'caret-black',
    disabled ? 'text-black-75 cursor-not-allowed' : '',
  ].filter(Boolean).join(' ')

  // Single-line fields (and visible password) — DemiBold value + placeholder.
  const singleLineFontClasses = 'font-demibold placeholder:font-demibold'
  // Multi-line textarea — Regular value + placeholder.
  const textareaFontClasses = 'font-regular placeholder:font-regular'

  const borderClasses = [
    'flex w-full',
    'border rounded-[4px]',
    'shadow-[0_1px_2px_0_rgba(16,24,40,0.05)]',
    disabled
      ? 'bg-black-5 border-black-75'
      : 'bg-white border-black',
    isTextarea && maxHeight ? 'rounded-[8px] items-stretch' : isTextarea ? 'rounded-[8px] items-start' : 'h-[42px] items-center',
    isPassword ? 'gap-2' : '',
  ].filter(Boolean).join(' ')

  return (
    <div
      className={['flex flex-col gap-2', className].filter(Boolean).join(' ')}
      style={{ width }}
    >
      {label && (
        <p className="text-semi font-medium text-black leading-[20px]">{label}</p>
      )}

      {isTextarea && maxHeight ? (
        /* Textarea with fixed max-height and scroll */
        <div
          className={[borderClasses, 'relative'].join(' ')}
          style={{ height: `${maxHeight}px` }}
        >
          <textarea
            ref={scrollRef}
            value={value}
            onChange={e => onChange?.(e.target.value)}
            onScroll={updateScroll}
            placeholder={placeholder}
            disabled={disabled}
            className={[
              fieldClasses,
              textareaFontClasses,
              'flex-1 h-full overflow-y-auto scrollbar-hide',
              overflows ? 'pl-3 pr-1 py-2' : 'px-3 py-2',
            ].join(' ')}
            style={{ scrollbarWidth: 'none' }}
          />
          {overflows && (
            <div className="pr-1 py-2 flex items-stretch shrink-0">
              <Scrollbar
                thumbRatio={scrollState.thumbRatio}
                scrollProgress={scrollState.progress}
                className="h-full"
              />
            </div>
          )}
        </div>
      ) : isTextarea ? (
        /* Textarea without scroll — grows freely */
        <div
          className={borderClasses}
          style={{ minHeight: `${minHeight}px` }}
        >
          <textarea
            value={value}
            onChange={e => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={[fieldClasses, textareaFontClasses, 'px-3 py-2 flex-1'].join(' ')}
            style={{ minHeight: `${minHeight - 18}px` }}
          />
        </div>
      ) : (
        /* Single-line input (text or password) */
        <div className={borderClasses}>
          {isPassword && !showPassword ? (
            /* Hidden password — custom dot rendering to match Figma */
            <div className="flex-1 flex items-center px-3 min-w-0 relative">
              <span
                className="text-black-75 font-medium leading-[10px] tracking-[4px] select-none"
                style={{ fontSize: '10px' }}
                aria-hidden="true"
              >
                {'●'.repeat(value.length)}
              </span>
              {/* Hidden real input for keyboard/paste support */}
              <input
                ref={inputRef}
                type="text"
                value={value}
                onChange={e => onChange?.(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                className="absolute inset-0 opacity-0 cursor-text"
                autoComplete="current-password"
              />
            </div>
          ) : (
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={e => onChange?.(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              className={[
                fieldClasses,
                singleLineFontClasses,
                'px-3',
              ].join(' ')}
            />
          )}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(prev => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="shrink-0 pr-3"
            >
              {showPassword
                ? <ShowIcon size={16} className="text-black" />
                : <HideIcon size={16} className="text-black" />
              }
            </button>
          )}
        </div>
      )}

      {hint && (
        <p className={`text-xs font-regular leading-[14px] ${error ? 'text-stop' : 'text-black-75'}`}>{hint}</p>
      )}
    </div>
  )
}
