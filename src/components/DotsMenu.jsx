/**
 * DotsMenu — Vertical 3-dots trigger + right-aligned `DropdownMenu` panel.
 *
 * Atomic composition of the existing `DotsVerticalIcon` + `DropdownMenu`
 * primitives. Useful as a contextual action menu on table rows and
 * cards (Figma node 12832-8814 "3 dots vertical" trigger + the
 * standard options panel beneath).
 *
 * Behaviour:
 *   - Hover the dots (or the panel) → menu opens.
 *   - Leave both the dots and the panel → menu closes.
 *   - Keyboard focus on the dots also opens; blur closes.
 *   - Press Escape → closes the menu immediately.
 *   - Selecting an option fires `onSelect(option)` and closes the menu.
 *
 * Panel positioning: the menu is absolutely positioned directly below
 * the dots trigger and right-aligned (`right-0`) so its right edge sits
 * flush with the icon. The visual 4px separation is achieved with
 * `pt-[4px]` on the panel wrapper (instead of `mt-[4px]`) so the 4px
 * gap remains a hover target — otherwise moving from the trigger down
 * to the panel would cross dead space and close the menu.
 *
 * Props:
 *   options       string[]            — menu option labels
 *   onSelect      function(option)    — called with option label
 *   size          number              default: 32 — dots icon size
 *   align         "right" | "left"    default: "right" — panel horizontal anchor
 *   ariaLabel     string              default: "More options"
 *   className     string              — applied to the outer wrapper
 *   menuClassName string              — applied to the DropdownMenu panel
 */

import { useCallback, useEffect, useState } from 'react'
import DropdownMenu from './DropdownMenu'
import { DotsVerticalIcon } from '../Icons'

export default function DotsMenu({
  options = [],
  onSelect,
  size = 32,
  align = 'right',
  ariaLabel = 'More options',
  className = '',
  menuClassName = '',
}) {
  const [open, setOpen] = useState(false)

  // Escape closes immediately. Outside-click closing is no longer needed
  // because hover/blur already handle it.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const handleSelect = useCallback((option) => {
    onSelect?.(option)
    setOpen(false)
  }, [onSelect])

  const alignClass = align === 'left' ? 'left-0' : 'right-0'

  return (
    // Wrapper receives hover events for both the trigger AND the absolutely
    // positioned panel (which is a DOM descendant, so its hover bubbles up).
    // The 4px visual gap between trigger and panel is handled by `pt-[4px]`
    // on the panel wrapper so the gap itself stays inside the hover area.
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        <DotsVerticalIcon size={size} />
      </button>

      {open && (
        <div className={`absolute top-full ${alignClass} pt-[4px] z-20`}>
          <DropdownMenu
            options={options}
            onSelect={handleSelect}
            className={menuClassName}
          />
        </div>
      )}
    </div>
  )
}
