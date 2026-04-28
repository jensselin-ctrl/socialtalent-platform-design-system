/**
 * ScoringRubric — Interview-plan scoring rubric row
 * (Figma node 12610-3052 "ScoringRubricInterviewPlan").
 *
 * 998px card crowned by a 14px DemiBold "Scoring Rubric" title,
 * followed by a row of scoring criteria separated by vertical
 * dividers. Each criterion stacks a 32px `ScoringBadge` (NPS smiley,
 * outlined) above a 136px-wide 12px description line.
 *
 *   ┌────────────────────────────────────────────────────────────┐
 *   │ Scoring Rubric                                             │
 *   │                                                            │
 *   │   ⊘   │   ☹   │   😕  │   😐   │   🙂   │   😄             │
 *   │ Candidate │ No relevant │ Clear story │ Clear story │ …    │
 *   │ don't have│ example.    │ + metric.   │ + metric.   │      │
 *   └────────────────────────────────────────────────────────────┘
 *
 * Atomic composition — reuses `ScoringBadge` for the smileys (which
 * in turn reuses `NpsSmileyButton`). All six sentiment states are
 * driven by a simple `{ state, description }[]` data array so
 * parents can reorder, rename, or trim the rubric without touching
 * the component.
 *
 * Props:
 *   title       string              default: "Scoring Rubric"
 *   items       { state, description }[]
 *                                   default: Figma 6-state rubric
 *                                   (nonExisting → happy).
 *   width       number | string     default: 998
 *   className   string
 */

import { useState } from 'react'
import ScoringBadge from './ScoringBadge'

const DEFAULT_ITEMS = [
  { state: 'nonExisting',     description: "Candidate don't have this criteria." },
  { state: 'sad',             description: 'No relevant example.' },
  { state: 'somewhatSad',     description: 'Clear story + one metric.' },
  { state: 'neutral',         description: 'Clear story + one metric.' },
  { state: 'somewhatHappy',   description: 'Detailed challenges + multiple metrics.' },
  { state: 'happy',           description: 'End-to-end ownership with quantified impact.' },
]

export default function ScoringRubric({
  title = 'Scoring Rubric',
  items = DEFAULT_ITEMS,
  // Selection — controlled (`value` + `onChange`) or uncontrolled
  // (`defaultValue`). When any selection prop is in play, every badge
  // becomes clickable: the matching one renders filled, the rest
  // outlined. Clicking the currently-selected badge again toggles it
  // off (returns to no selection). Pass `interactive={false}` to keep
  // the rubric purely informational (legend mode).
  value,
  defaultValue = null,
  onChange,
  interactive = true,
  width = 998,
  className = '',
}) {
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const selected = isControlled ? value : internal

  const handleSelect = (state) => {
    if (!interactive) return
    const next = selected === state ? null : state
    if (!isControlled) setInternal(next)
    onChange?.(next)
  }

  return (
    <div
      className={`flex flex-col gap-[20px] items-start ${className}`}
      style={{ width }}
    >
      {title && (
        <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
          {title}
        </p>
      )}

      {/* Criterion row — `items-start justify-between` spaces items
          evenly across the 998px width. Each item pairs a 32px
          smiley with a 136px description column (wraps to 2 lines
          when needed — matches the Figma "Candidate don't have
          this criteria." wrap). Vertical dividers are 1px hairlines
          stretched to the row height via `self-stretch`. */}
      <div className="flex items-start justify-between w-full">
        {items.map(({ state, description }, i) => (
          <RubricItem
            key={i}
            state={state}
            description={description}
            showDivider={i > 0}
            selected={selected === state}
            onClick={interactive ? () => handleSelect(state) : undefined}
          />
        ))}
      </div>
    </div>
  )
}

// Each criterion + its leading divider (skipped on the first item).
// Keeping the divider inside the item keeps the flex row in sync —
// separate <Divider /> nodes would break the `justify-between`
// spacing because Tailwind would count them as extra siblings.
function RubricItem({ state, description, showDivider, selected, onClick }) {
  return (
    <>
      {showDivider && (
        <div className="w-px self-stretch bg-black-10 shrink-0" aria-hidden="true" />
      )}
      <div className="flex flex-col gap-[12px] items-start justify-center shrink-0">
        <ScoringBadge state={state} selected={selected} onClick={onClick} />
        <p className="text-xs font-regular leading-[14px] text-black w-[136px]">
          {description}
        </p>
      </div>
    </>
  )
}
