/**
 * StepIndicator — Step or agree/disagree choice indicator
 *
 * Matches Figma "AgreeAndSecuenceBox" (node 1582-14309).
 * Used in multi-step flows and Likert-scale survey rows.
 *
 * Props:
 *   variant   'choice-default' | 'choice-selected'
 *             | 'step-default' | 'step-current' | 'step-completed'
 *             default: 'choice-default'
 *   label     string   — displayed below the icon (e.g. "Strongly disagree" or "Step 1")
 *   step      number   — step number shown inside the circle (step variants only)
 *   onClick   func     — only fired on 'choice-default'
 *   className string
 */

import { ChecklistCircleIcon } from '../Icons'

export default function StepIndicator({
  variant = 'choice-default',
  label = '',
  step = 1,
  onClick,
  className = '',
}) {
  const isChoice   = variant === 'choice-default' || variant === 'choice-selected'
  const isCurrent  = variant === 'step-current'
  const isCompleted = variant === 'step-completed'
  const isSelected = variant === 'choice-selected'

  // ── Circle node ────────────────────────────────────────────────────────────
  let circle
  if (variant === 'choice-default') {
    circle = (
      <div className="size-[32px] rounded-full border-2 border-black bg-white shrink-0" />
    )
  } else if (isSelected) {
    circle = <ChecklistCircleIcon size={32} />
  } else {
    // step-default / step-current / step-completed
    const bg = isCurrent ? 'bg-black' : isCompleted ? 'bg-emerald' : 'bg-white'
    const border = (!isCurrent && !isCompleted) ? 'border-2 border-black' : ''
    const textColor = (isCurrent || isCompleted) ? 'text-white' : 'text-black'
    circle = (
      <div className={`size-[32px] rounded-full flex items-center justify-center shrink-0 ${bg} ${border}`}>
        <span className={`text-h4 font-demibold leading-none ${textColor}`}>{step}</span>
      </div>
    )
  }

  // ── Label style ────────────────────────────────────────────────────────────
  const labelClass = (isSelected || isCurrent)
    ? 'text-xs-strong font-demibold text-black'
    : 'text-xs font-medium text-black'

  const Tag = variant === 'choice-default' ? 'button' : 'div'

  return (
    <Tag
      className={`flex flex-col items-center gap-[8px] w-[110px] ${variant === 'choice-default' ? 'cursor-pointer' : ''} ${className}`}
      onClick={variant === 'choice-default' ? onClick : undefined}
    >
      {circle}
      <span className={`${labelClass} text-center leading-[14px] whitespace-nowrap`}>{label}</span>
    </Tag>
  )
}
