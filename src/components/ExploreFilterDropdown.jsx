/**
 * ExploreFilterDropdown — generic trigger + popover panel used to assemble
 * the Explore page's filter row (Figma node 16054-41296 "Explore filter 2.0").
 *
 * Sister of `FilterDropdown`, but content-agnostic: the panel body is a slot
 * (`children`), so the same trigger drives every Figma variant — Sort radio
 * list, Skills 4-column checklist, Presenters A–Z bucketed grid, AI
 * activities single checkbox, Content type / Levels / Created by / Categories
 * stacked checkboxes.
 *
 * Trigger states (mirrors the canonical `Dropdown` / `FilterDropdown`
 * convention so closed-with-selection reads as "filter applied" across the
 * platform):
 *   • closed,  count = 0 → white bg + black border + chevron down
 *   • closed,  count > 0 → white bg + black border + lime `AlertBadge`(count)
 *                          + chevron down  (the "selected" closed state)
 *   • open,    any count → bg-emerald + white label + chevron up
 *
 * Panel — absolutely-positioned overlay (`top-full mt-[4px] z-30`) so it
 * floats above neighbouring rows, never displaces the bar layout, and the
 * Apply CTA stays put when filters open / close.
 *
 *   • bg-white border border-black rounded-[4px]
 *   • Drop-1 shadow (`shadow-[0_0_5px_rgba(29,29,27,0.13)]`)
 *   • Default padding `px-[12px] py-[24px]` — override via `panelClassName`
 */

import { useEffect, useRef, useState } from 'react'
import { DropdownArrowDownIcon, DropdownArrowUpIcon } from '../Icons'
import AlertBadge from './AlertBadge'

export default function ExploreFilterDropdown({
  label,
  count = 0,             // selected-filter count → drives the closed badge
  width,                 // number — fixed trigger width; omit for content-width
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,              // panel body
  panelClassName = '',
  panelWidth,            // number — pin the overlay to a specific width
  align = 'left',        // 'left' | 'right' anchor for the overlay
  className = '',
}) {
  const isControlled = openProp !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const open = isControlled ? openProp : internalOpen

  const setOpen = (next) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const rootRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const showBadge = !open && count > 0
  const triggerStyle = width ? { width } : undefined
  const panelStyle = panelWidth ? { width: panelWidth } : undefined

  return (
    <div ref={rootRef} className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={triggerStyle}
        className={[
          // Figma 16058-2515 etc.: 42px gap between label and trailing
          // chevron/badge cluster on **content-width triggers** (Sort /
          // AI activities / Content type — no `width` prop). On
          // **fixed-width triggers** (Skills 132, Presenters 171, Levels
          // 138, Created by 172) `justify-between` distributes the slack
          // and the gap drops to a 12px minimum so the lime `AlertBadge`
          // (closed-with-selection state) doesn't push the chevron past
          // the right edge.
          'flex items-center justify-between',
          width ? 'gap-[12px]' : 'gap-[42px]',
          'px-[16px] py-[12px] rounded-[4px] border',
          'text-sm-strong font-demibold leading-[18px] whitespace-nowrap',
          'transition-colors',
          open
            ? 'bg-emerald border-emerald text-white'
            : 'bg-white border-black text-black',
        ].join(' ')}
      >
        <span className="text-left">{label}</span>
        {/* Trailing cluster — 12px between badge and chevron, matching the
            canonical `Dropdown` component's `gap-3` convention. With
            `justify-between` on the outer flex, the cluster sits flush
            against the right padding edge in both default (chevron only)
            and selected (badge + chevron) states, so the trigger width
            never changes between states. */}
        <span className="flex items-center gap-[12px] shrink-0">
          {showBadge && <AlertBadge count={count} />}
          {open ? (
            <DropdownArrowUpIcon size={18} className="text-white" />
          ) : (
            <DropdownArrowDownIcon size={18} className="text-black" />
          )}
        </span>
      </button>

      {open && (
        <div
          style={panelStyle}
          className={[
            'absolute top-full mt-[4px] z-30',
            align === 'right' ? 'right-0' : 'left-0',
            'bg-white border border-black rounded-[4px]',
            'shadow-[0_0_5px_0_rgba(29,29,27,0.13)]',
            panelClassName || 'px-[12px] py-[24px]',
          ].join(' ')}
        >
          {children}
        </div>
      )}
    </div>
  )
}
