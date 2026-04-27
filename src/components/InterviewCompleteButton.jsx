/**
 * InterviewCompleteButton — Interview-assistant footer state
 * (Figma node 15318-20783 light / 16974-37525 dark).
 *
 * Two variants driven by `state`:
 *
 *   - 'pending'   → emerald CTA "Mark interview as completed" with a
 *                   16px filled `ChecklistCircleIcon` trailing the
 *                   label. Light mode renders an outlined secondary
 *                   button (white bg + emerald border + emerald text);
 *                   dark mode flips to a filled primary (emerald bg +
 *                   white text) so the CTA reads on the black panel.
 *   - 'completed' → "Interview completed" label + 24px filled
 *                   `ChecklistCircleIcon`. Read-only confirmation —
 *                   not a button. Label colour follows `darkMode`.
 *
 * Atomic composition: the pending state is the canonical `Button`
 * primitive (variant=secondary in light, variant=primary in dark).
 * The trailing icon recolours via Tailwind
 * `[&_circle]:fill-emerald [&_path:last-child]:fill-white` (same
 * pattern used by `AccessIndicator`, `ConsentBlock`, `Message`).
 */

import Button from './Button'
import { ChecklistCircleIcon } from '../Icons'

const ICON_CLASSES = '[&_circle]:fill-emerald [&_path:last-child]:fill-white'

export default function InterviewCompleteButton({
  state = 'pending',
  pendingLabel = 'Mark interview as completed',
  completedLabel = 'Interview completed',
  onClick,
  darkMode = false,
  className = '',
}) {
  if (state === 'completed') {
    const labelClass = darkMode ? 'text-white' : 'text-black'
    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center justify-center gap-[12px] h-[42px] ${className}`}
      >
        <p className={`text-sm-strong font-demibold leading-[18px] whitespace-nowrap ${labelClass}`}>
          {completedLabel}
        </p>
        <ChecklistCircleIcon size={24} className={ICON_CLASSES} />
      </div>
    )
  }

  return (
    <Button
      variant={darkMode ? 'primary' : 'secondary'}
      onClick={onClick}
      iconRight={<ChecklistCircleIcon size={16} className={ICON_CLASSES} />}
      className={className}
    >
      {pendingLabel}
    </Button>
  )
}
