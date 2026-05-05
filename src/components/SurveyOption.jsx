/**
 * SurveyOption — Survey / feedback Likert-scale selection card
 *
 * Used in surveys and feedback forms as a selectable answer option —
 * e.g. "Strongly disagree" → "Strongly agree" in an agree/disagree scale,
 * or any labelled choice in a survey question.
 *
 * Props:
 *   label     string   — option label, e.g. "Strongly disagree"
 *   selected  boolean  — controlled selected state            default: false
 *   size      string   — 'big' | 'small'                     default: 'big'
 *   onChange  function — () => void
 *   className string
 */

import ChecklistCircleSvg from '../Icons/svg/checklist-circle.svg?react'

export default function SurveyOption({ label = 'Option', selected = false, size = 'big', onChange, className = '' }) {
  const isBig    = size === 'big'
  const iconSize = isBig ? 32 : 24

  const cardSize  = isBig ? 'w-[196px] h-[108px]' : 'w-[128px] h-[94px]'
  const textWidth = isBig ? 'w-[156px]' : 'w-[88px]'
  const textStyle = isBig ? 'text-accent leading-[20px]' : 'text-xxs-strong leading-[14px]'

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onChange}
      className={`flex flex-col gap-[16px] items-center ring-1 ring-inset ring-black rounded-[10px] p-[20px] transition-colors
        ${cardSize}
        ${selected ? 'bg-frost' : 'bg-white hover:bg-pear'}
        ${className}`}
    >
      {selected ? (
        /* Emerald filled circle with white checkmark */
        <ChecklistCircleSvg
          className="[&_circle]:fill-emerald shrink-0"
          style={{ width: iconSize, height: iconSize }}
          aria-hidden="true"
        />
      ) : (
        /* Empty circle ring */
        <div
          className="rounded-full ring-1 ring-inset ring-black bg-white shrink-0"
          style={{ width: iconSize, height: iconSize }}
        />
      )}

      <span className={`font-demibold text-black text-center ${textStyle} ${textWidth}`}>
        {label}
      </span>
    </button>
  )
}
