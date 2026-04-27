/**
 * InterviewCompleteButton — Interview-assistant footer state
 * (Figma node 15318-20783).
 *
 * Two variants driven by `state`:
 *
 *   - 'pending'   → Outlined emerald CTA "Mark interview as
 *                   completed" with a 16px filled `ChecklistCircleIcon`
 *                   trailing the label.
 *   - 'completed' → Plain "Interview completed" label + 24px filled
 *                   `ChecklistCircleIcon`. Read-only confirmation —
 *                   not a button.
 *
 * Atomic composition: the pending state is a `Button` (`variant="secondary"`,
 * default emerald scheme) — same outlined-on-white pill used elsewhere
 * for secondary CTAs. The trailing icon recolours via Tailwind
 * `[&_circle]:fill-emerald [&_path:last-child]:fill-white` (same pattern
 * `AccessIndicator` and `ConsentBlock` use).
 */

import Button from './Button'
import { ChecklistCircleIcon } from '../Icons'

const ICON_CLASSES = '[&_circle]:fill-emerald [&_path:last-child]:fill-white'

export default function InterviewCompleteButton({
  state = 'pending',
  pendingLabel = 'Mark interview as completed',
  completedLabel = 'Interview completed',
  onClick,
  className = '',
}) {
  if (state === 'completed') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center justify-center gap-[12px] h-[42px] ${className}`}
      >
        <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
          {completedLabel}
        </p>
        <ChecklistCircleIcon size={24} className={ICON_CLASSES} />
      </div>
    )
  }

  return (
    <Button
      variant="secondary"
      onClick={onClick}
      iconRight={<ChecklistCircleIcon size={16} className={ICON_CLASSES} />}
      className={className}
    >
      {pendingLabel}
    </Button>
  )
}
