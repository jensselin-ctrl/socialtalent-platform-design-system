/**
 * Navbar — Full top-navigation bar with managed dropdown state
 *
 * Figma node 16008-10676. The production top-nav strip that combines:
 *
 *   • 70px white top bar with Drop 1 shadow
 *   • Brand (StIcon by default) + primary `NavBlock` on the left
 *   • Secondary nav (Admin / Me / Help) on the right — each acts as a
 *     dropdown trigger, toggling between default / hover / current
 *     (pear + chevron up) states as it opens
 *   • Optional red notification indicator dot on any secondary item
 *   • Dropdown panels rendered below the bar via absolute positioning
 *     — parent supplies the `NavbarDropdown` content per trigger
 *
 * State management is controlled-or-uncontrolled:
 *   • Pass `open` + `onOpenChange` for parent-controlled state
 *   • Pass `defaultOpen` for initial state with internal state
 *   • Click a secondary item toggles its dropdown; click again closes
 *
 * Props
 *   brand              ReactNode   — left branding. Default `<StIcon size={32} />`
 *   primary            ReactNode   — primary `NavBlock` on the left
 *   secondary          Item[]      — secondary nav items. Each entry:
 *                                    `{ id, label, notification? }`.
 *                                    Renders as a `NavbarItem` with
 *                                    `showIcon={false} dropdown={true}`;
 *                                    `current` is driven by open state.
 *   dropdowns          { [id]: ReactNode } — dropdown panels keyed by
 *                                            secondary item id. Typically
 *                                            `<NavbarDropdown />` instances.
 *   dropdownClassName  { [id]: string }   — Tailwind positioning classes
 *                                            for each panel relative to
 *                                            the inner 1280px content
 *                                            column. Admin/Help typically
 *                                            `"right-0 top-[78px]"`, Me
 *                                            `"right-0 top-[78px]"`, etc.
 *   open               id | null   — controlled open state
 *   defaultOpen        id | null   — uncontrolled initial state
 *   onOpenChange       function    — `(nextId | null) => void`
 *   contentWidth       number|string — inner content column width.
 *                                      Default `1280` (px) — matches the
 *                                      Figma 80px gutters on a 1440px
 *                                      design. Pass `'100%'` for a fully
 *                                      fluid nav with no max width.
 *   className          string      — forwarded to the outer wrapper
 *
 * Usage
 *   const [open, setOpen] = useState(null)
 *
 *   <Navbar
 *     primary={<NavBlock items={primaryNav} />}
 *     secondary={[
 *       { id: 'admin', label: 'Admin' },
 *       { id: 'me',    label: 'Me', notification: true },
 *       { id: 'help',  label: 'Help' },
 *     ]}
 *     dropdowns={{
 *       admin: <NavbarDropdown title="Admin settings" headerGap={12}>…</NavbarDropdown>,
 *       me:    <NavbarDropdown user={user}>…</NavbarDropdown>,
 *       help:  <NavbarDropdown title="How can we help?" headerGap={12}>…</NavbarDropdown>,
 *     }}
 *     dropdownClassName={{
 *       admin: 'left-[996px] top-[78px]',
 *       me:    'right-[80px] top-[78px]',
 *       help:  'left-[996px] top-[78px]',
 *     }}
 *     open={open}
 *     onOpenChange={setOpen}
 *   />
 */

import { useState } from 'react'
import { StIcon } from '../Icons'
import NavbarItem from './NavbarItem'

export default function Navbar({
  brand,
  primary,
  secondary = [],
  dropdowns = {},
  dropdownClassName = {},
  open,
  defaultOpen = null,
  onOpenChange,
  contentWidth = 1280,
  className = '',
  ariaLabel = 'Main navigation',
}) {
  const isControlled = open !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const resolvedOpen = isControlled ? open : internalOpen

  const setOpen = (next) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const toggle = (id) => setOpen(resolvedOpen === id ? null : id)

  // Icon's inline `color: currentColor` overrides any direct
  // `text-*` class, so propagate the leaf colour through a parent
  // wrapper. `flex` (not `inline-flex`) avoids inline baseline
  // padding so the wrapper is exactly 32×32, matching Figma.
  const resolvedBrand = brand ?? (
    <div className="text-leaf flex size-[32px]"><StIcon size={32} /></div>
  )
  const innerMaxWidth =
    typeof contentWidth === 'number' ? `${contentWidth}px` : contentWidth
  const activeDropdown = resolvedOpen != null ? dropdowns[resolvedOpen] : null

  return (
    <header
      aria-label={ariaLabel}
      className={[
        // Fill the parent by default — sized by the context it's
        // placed into (sticky header, full-width layout slot, etc.).
        'relative w-full bg-white',
        // Shadow only while nothing is open — when a dropdown is
        // visible the dropdown itself carries the shadow, matching
        // the Figma "Drop 1" pattern.
        resolvedOpen ? '' : 'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* 70px top bar. Inner content column is capped at
          `contentWidth` (default 1280px — Figma 80px gutters on a
          1440px design) and centred; the dropdown layer is anchored
          to this same column so panel positions stay aligned with
          their trigger regardless of viewport width. */}
      <div className="h-[70px] flex items-center">
        <div
          className="relative w-full mx-auto flex items-end justify-between"
          style={{ maxWidth: innerMaxWidth }}
        >
          {/* Left: brand + primary. `items-end` baselines the 32px
              ST icon with the 34px NavBlock items — matches the
              Figma menu-row alignment (node 17287-90446). */}
          <div className="flex items-end gap-[40px] shrink-0">
            <div className="shrink-0">{resolvedBrand}</div>
            {primary}
          </div>

          {/* Right: secondary (dropdown triggers) */}
          <nav aria-label="Secondary" className="flex items-end gap-[12px] shrink-0">
            {secondary.map(({ id, label, notification }) => (
              <div key={id} className="relative">
                <NavbarItem
                  label={label}
                  showIcon={false}
                  dropdown
                  current={resolvedOpen === id}
                  onClick={() => toggle(id)}
                />
                {notification && (
                  // 6px lime dot aligned to the top-left of the pill
                  // — matches the Figma indicator at frame-absolute
                  // [1226, 23] which lands just inside the left edge
                  // of the Me button at row top.
                  <span
                    aria-label="Has notifications"
                    className="absolute top-[4px] left-[4px] size-[6px] rounded-full bg-lime pointer-events-none"
                  />
                )}
              </div>
            ))}
          </nav>

          {/* Dropdown layer — anchored to the 1280px content column
              (the immediate `relative` parent), so panel positions
              stay aligned with their trigger at any viewport width.
              Default position `right-0 top-[78px]` puts the panel
              against the content column's right edge, 8px below the
              70px bar — matches Figma for Admin / Me / Help. */}
          {activeDropdown && (
            <div
              className={[
                'absolute z-10',
                dropdownClassName[resolvedOpen] ?? 'right-0 top-[78px]',
              ].filter(Boolean).join(' ')}
            >
              {activeDropdown}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
