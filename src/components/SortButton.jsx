/**
 * SortButton — inline table-header sort control (Figma node 7847-12357
 * "Secont filter custom").
 *
 * A 12px DemiBold label paired with a stacked up/down arrow column. Three
 * states cover all Figma variants:
 *
 *   "none"  — black-75 label, both arrows visible (unsorted)
 *   "asc"   — link-blue label, only the up arrow visible (sorted ascending)
 *   "desc"  — link-blue label, only the down arrow visible (sorted descending)
 *
 * The "hidden" arrow in asc / desc is rendered at `opacity-0` rather than
 * removed, so the column width stays identical across states and the
 * surrounding row doesn't reflow when the user sorts.
 *
 * Atomic composition — reuses `DropdownArrowUpIcon` and
 * `DropdownArrowDownIcon` from the icon library. No new SVG asset.
 *
 * Props:
 *   label     string                        — required column label
 *   state     "none" | "asc" | "desc"       default: "none"
 *   onClick   function                      — single click handler. Parent
 *                                             owns state transitions. A
 *                                             typical none → desc → asc
 *                                             cycle is handled by the parent.
 *   className string
 */

import { DropdownArrowUpIcon, DropdownArrowDownIcon } from '../Icons'

export default function SortButton({
  label,
  state = 'none',
  onClick,
  className = '',
}) {
  const textColour = state === 'none' ? 'text-black-75' : 'text-link'

  const upOpacity   = state === 'desc' ? 'opacity-0' : 'opacity-100'
  const downOpacity = state === 'asc'  ? 'opacity-0' : 'opacity-100'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Sort by ${label}`}
      aria-pressed={state !== 'none'}
      className={`inline-flex items-center gap-[4px] shrink-0 ${className}`}
    >
      <span className={`text-xs-strong font-demibold leading-[14px] whitespace-nowrap ${textColour}`}>
        {label}
      </span>
      {/* Stacked 12px arrows with -4px top/bottom overlap, matching Figma's
          pb-[4px] + mb-[-4px] compression so the two glyphs nest tight. */}
      <span className="inline-flex flex-col items-center">
        <DropdownArrowUpIcon   size={12} className={`${upOpacity}   -mb-[4px] ${textColour}`} />
        <DropdownArrowDownIcon size={12} className={`${downOpacity} ${textColour}`} />
      </span>
    </button>
  )
}
