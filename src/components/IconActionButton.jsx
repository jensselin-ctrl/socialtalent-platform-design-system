/**
 * IconActionButton — Small icon button with tooltip on hover
 *
 * Default: transparent background, 4px padding.
 * Hover: background switches to lime, ocean tooltip appears above.
 * Reuses the existing Tooltip component for the bubble + caret.
 *
 * Tooltip is rendered through a React portal into `document.body` with
 * `position: fixed`, positioned from the button's `getBoundingClientRect`.
 * This is important because the button is commonly used inside
 * `overflow-hidden` / `overflow-y-auto` containers (e.g. `HiringBlock.List`
 * scroll panes) — a purely absolute-positioned tooltip would be clipped by
 * the scroll viewport. A fixed-positioned portal escapes all ancestor
 * overflow contexts.
 *
 * Props:
 *   icon      JSX                    — icon sized to match the size prop
 *   label     string                 — tooltip text and aria-label   default: ''
 *   size      'normal' | 'small'     — normal: 20px icon, Big tooltip, 8px gap
 *                                       small:  12px icon, Small tooltip, 4px gap
 *   onClick   function
 *   className string
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Tooltip from './Tooltip'

export default function IconActionButton({ icon, label = '', size = 'normal', onClick, className = '' }) {
  const isSmall = size === 'small'
  const buttonRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState({ left: 0, top: 0 })

  // Keep the tooltip glued to the button on scroll / resize while it's
  // visible. `scroll: true` on the capture listener catches nested scroll
  // containers — otherwise scrolling inside `HiringBlock.List` would move
  // the button under the now-stale tooltip position.
  const updatePosition = useCallback(() => {
    const el = buttonRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    // The Tooltip has a 10px transparent pb below its caret tip. Mirror the
    // original `bottom-[calc(100%-2px)]` / `bottom-[calc(100%-6px)]` maths
    // in fixed-position coordinates so the visible caret-to-button gap stays
    // at exactly 8px (normal) / 4px (small).
    const bottomOffset = isSmall ? 6 : 2
    setCoords({
      left: rect.left + rect.width / 2,
      top: rect.top + bottomOffset,
    })
  }, [isSmall])

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
    return () => {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [open, updatePosition])

  // Close on Escape so keyboard focus + escape dismisses the tip cleanly.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className={`relative inline-flex ${isSmall ? 'size-[20px]' : 'size-[28px]'} ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={label}
        className={`
          size-full flex items-center justify-center p-[4px] rounded-[4px]
          bg-transparent transition-colors
          ${open ? 'bg-lime' : ''} hover:bg-lime
        `}
      >
        <div className={`${isSmall ? 'size-[12px]' : 'size-[20px]'} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
      </button>

      {open && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed z-[1000] pointer-events-none whitespace-nowrap"
          style={{
            left: coords.left,
            top: coords.top,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <Tooltip text={label} size={isSmall ? 'Small' : 'Big'} align="Center" />
        </div>,
        document.body
      )}
    </div>
  )
}
