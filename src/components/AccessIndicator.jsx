/**
 * AccessIndicator — Inline Yes/No access state indicator
 *
 * Shows "Yes" + emerald checkmark circle OR "No" + stop ✕ circle.
 * Fixed 56px wide, 20px tall (icon height). Uses existing filled SVG icons
 * with circle colour overridden via Tailwind arbitrary variant.
 *
 * Props:
 *   access    boolean    — true = Yes + green check, false = No + red ✕   default: true
 *   className string
 */

import { ChecklistCircleIcon, FailFilledIcon } from '../Icons'

export default function AccessIndicator({ access = true, className = '' }) {
  return (
    <div className={`inline-flex items-center justify-between w-[56px] ${className}`}>
      <span className="text-xs-strong font-demibold text-black">
        {access ? 'Yes' : 'No'}
      </span>
      {access
        ? <ChecklistCircleIcon size={20} className="[&_circle]:fill-emerald" />
        : <FailFilledIcon size={20} className="[&_circle]:fill-stop" />
      }
    </div>
  )
}
