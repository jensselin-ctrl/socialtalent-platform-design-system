/**
 * InterviewPerformanceBlock — "Your interview performance" KPI card
 * (Figma node 15901-30112 "InterviewPerformance").
 *
 * 1280px white rounded card mirroring the shell of `InterviewFeedbackBlock`
 * (icon + H3 title + description) but with an `InterviewMetricsBlock` body
 * instead of a table:
 *
 *   ┌──────────────────────────────────────────────────────────┐
 *   │ 💬 Your interview performance                            │
 *   │    Key performance indicators for interview quality …    │
 *   │                                                          │
 *   │   ┌──── 240 ────┐  ┌──── 240 ────┐  ┌──── 240 ────┐     │
 *   │   │  84%        │  │ 0.2%        │  │ 52%         │     │
 *   │   │  hiring …   │  │ risky …     │  │ talk ratio  │     │
 *   │   └─────────────┘  └─────────────┘  └─────────────┘     │
 *   └──────────────────────────────────────────────────────────┘
 *
 * Atomic composition — no new primitives:
 *   - `InterviewMetricsBlock size="long"` renders the three-up 240px
 *     percent cards (already covers `tone: "negative"` for risky metrics).
 *   - `InterviewingIcon` (32px) from the icon library.
 *
 * The card header + description block is inlined rather than extracted
 * into a shared shell because only `InterviewFeedbackBlock` and this
 * component use it, and the layout needs diverge (table + paginated
 * footer vs. a simple metrics row). Keep the shell code local until a
 * third user appears.
 *
 * Props:
 *   title        string    default: "Your interview performance"
 *   description  string    default: "Key performance indicators …"
 *   icon         ReactNode default: <InterviewingIcon size={32} />
 *   metrics      Array<{ progress, label, tooltip?, tone? }>   — passed to
 *                `InterviewMetricsBlock`. Defaults to the three Figma
 *                metrics (hiring plan coverage / risky behaviours / talk
 *                ratio) so the out-of-the-box render matches node 15901-30112.
 *   size         "small" | "long" | "roles"                    default: "long"
 *   className    string
 */

import InterviewMetricsBlock from './InterviewMetricsBlock'
import { InterviewingIcon } from '../Icons'

const DEFAULT_METRICS = [
  {
    progress: 84,
    label: 'Your average hiring plan coverage rate.',
    tooltip: '% of interviews where you followed the hiring plan.',
  },
  {
    progress: 0.2,
    label: 'Your interviews with risky behaviours.',
    tooltip: '% of interviews where you displayed risky behaviours or asked risky questions.',
    tone: 'negative',
  },
  {
    progress: 52,
    label: 'Your average candidate talk ratio.',
    tooltip: '% of time the candidate was speaking during an interview.',
  },
]

export default function InterviewPerformanceBlock({
  title = 'Your interview performance',
  description = 'Key performance indicators for interview quality and effectiveness.',
  icon,
  metrics = DEFAULT_METRICS,
  size = 'long',
  className = '',
}) {
  const resolvedIcon = icon ?? <InterviewingIcon size={32} />

  return (
    <div className={`bg-white rounded-[20px] p-[32px] w-[1280px] flex flex-col gap-[40px] items-start ${className}`}>
      {/* Header — icon + title on one line, description indented 56px so
          it hangs under the title text (32px icon + 24px gap). */}
      <div className="flex flex-col gap-[2px] items-start">
        <div className="flex items-center gap-[24px]">
          <span className="shrink-0 inline-flex size-[32px] items-center justify-center text-black">
            {resolvedIcon}
          </span>
          <p className="text-h3 font-demibold text-black leading-[29.3px] whitespace-nowrap">
            {title}
          </p>
        </div>
        {description && (
          <p className="text-sm font-regular text-black leading-[18px] pl-[56px]">
            {description}
          </p>
        )}
      </div>

      <InterviewMetricsBlock size={size} items={metrics} />
    </div>
  )
}
