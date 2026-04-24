/**
 * InterviewPlanTabs — Tab row for selecting between interview rounds
 * (Figma node 12719-1344 "InterviewPlanTabs", variants 2 / 3 / 4 rounds).
 *
 * Row of fixed 193×50 pills with rounded top corners, separated by a
 * 1px black underline that stretches the full width of the parent
 * (Figma caps it at 1062px but in practice the underline follows the
 * content column it lives inside — pass width via `className` or a
 * fixed-width parent to match).
 *
 * Active tab   → `bg-forest text-white`.
 * Inactive tab → `bg-frost text-black-75` with `hover:bg-pistache text-black`.
 *
 * Nearly identical geometry to the Hire-page `RolesPanel` tab row
 * (same 14px DemiBold label, same forest/frost colouring, 24px gap,
 * rounded top corners, 1px underline). Kept as its own component
 * because the APIs diverge — `RolesPanel` mixes different-labelled
 * tabs from a fixed enum, while this row is always a numbered list
 * of rounds where the parent usually just picks a count.
 *
 * Props:
 *   rounds         string[]                 Custom labels. Overrides `count`.
 *   count          2 | 3 | 4                default: 2 — auto-generates
 *                                           `['Interview round 1', …]`.
 *   activeIndex    number                   Controlled active index.
 *   defaultActiveIndex number                default: 0 — uncontrolled fallback.
 *   onChange       function(index)
 *   className      string
 */

import { useState } from 'react'

// Identical visual rules to `RolesPanel` / `PanelTab` (194×50 there,
// 193×50 here — 1px Figma rounding quirk; kept 193 to match spec).
function RoundTab({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="tab"
      aria-selected={active}
      className={[
        'w-[193px] h-[50px] rounded-tl-[5px] rounded-tr-[5px]',
        'flex items-center justify-center py-[16px] overflow-hidden',
        'text-sm-strong font-demibold leading-[18px] text-center',
        'whitespace-nowrap transition-colors',
        active
          ? 'bg-forest text-white'
          : 'bg-frost text-black-75 hover:bg-pistache hover:text-black',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function InterviewPlanTabs({
  rounds,
  count = 2,
  activeIndex,
  defaultActiveIndex = 0,
  onChange,
  className = '',
}) {
  const resolvedRounds =
    rounds ?? Array.from({ length: count }, (_, i) => `Interview round ${i + 1}`)

  const [internalIndex, setInternalIndex] = useState(defaultActiveIndex)
  const active = activeIndex ?? internalIndex

  const handleClick = (i) => {
    if (onChange) onChange(i)
    else setInternalIndex(i)
  }

  return (
    <div className={`flex flex-col items-start w-full ${className}`}>
      <div className="flex gap-[24px] h-[50px]" role="tablist">
        {resolvedRounds.map((label, i) => (
          <RoundTab
            key={i}
            label={label}
            active={i === active}
            onClick={() => handleClick(i)}
          />
        ))}
      </div>
      <div className="h-px bg-black w-full" />
    </div>
  )
}
