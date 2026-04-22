/**
 * ProgressBadge — Progress ring with icon + label overlay. Extends ProgressCircle.
 *
 * Props:
 *   type      string  — 'progress' | 'challenge' | 'score' | 'percentage'   default: 'progress'
 *   progress  number  — 0–100 for the arc ring                              default: 0
 *   label     string  — Override label text (e.g. "4/5", "Passed", "Closed")
 *   value     string  — Score string for type='score' (e.g. "3.50")
 *   state     string  — 'default' | 'open' | 'closed'  (challenge only)    default: 'default'
 *   size      number  — Diameter in px                                      default: 68
 *   className string
 *
 * Types:
 *   progress   → ClockIcon + progress% label (small text)
 *   challenge  → MissionBadgeIcon + label text (small text); state='open' → solid emerald fill, white
 *   score      → centred value text only (accent/16px)
 *   percentage → centred progress% text only (accent/16px)
 */

import ProgressCircle from './ProgressCircle'
import { ClockIcon, ContentIcon } from '../Icons'

export default function ProgressBadge({
  type = 'progress',
  progress = 0,
  label = '',
  value = '',
  state = 'default',
  size = 68,
  tone = 'positive',
  className = '',
}) {
  // "Open" challenge → solid emerald circle, white content
  const isOpen = type === 'challenge' && state === 'open'

  // Auto-derive label if not provided
  const displayLabel = label || (
    type === 'progress' || type === 'percentage' ? `${progress}%` :
    type === 'score' ? value : ''
  )

  const hasIcon   = type === 'progress' || type === 'challenge'
  const largeText = type === 'score' || type === 'percentage'

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Background layer: solid fill (open) or progress ring */}
      {isOpen
        ? <div className="absolute inset-0 rounded-full bg-emerald" />
        : <ProgressCircle progress={progress} size={size} tone={tone} />
      }

      {/* Content overlay — inherits text colour for currentColor icons */}
      <div className={`absolute inset-0 flex flex-col items-center justify-center ${hasIcon ? 'gap-1' : ''} ${isOpen ? 'text-white' : 'text-black'}`}>
        {hasIcon && (
          type === 'progress'
            ? <ClockIcon size={16} />
            : <ContentIcon size={16} />
        )}
        {displayLabel && (
          <span className={largeText
            ? 'text-accent font-demibold leading-5'
            : 'text-xxs font-demibold leading-[14px]'
          }>
            {displayLabel}
          </span>
        )}
      </div>
    </div>
  )
}
