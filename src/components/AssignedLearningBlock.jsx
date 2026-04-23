/**
 * AssignedLearningBlock — 628px home-page card for the learner's currently
 * assigned learning path (Figma node 15718-2141 "LearningBlocks").
 *
 * Wraps the existing shell + hero + progress primitives:
 *
 *   ┌─────────────────────────────────────────────────────────────┐
 *   │ 🧭 Your currently assigned learning path         More info  │  ← HiringBlock header
 *   │                                                             │
 *   │ ┌──────────── ResumeLearning (start / continue) ──────────┐ │
 *   │ │  Johnny Campbell hero + CTA                             │ │
 *   │ └─────────────────────────────────────────────────────────┘ │
 *   │                                                             │
 *   │ The 5 stories every Hiring Manager must tell                │
 *   │ 🕑 ▓▓▓░░  1 hr 30 mins left   📘 ▓░░░░  0/2 Missions       │
 *   └─────────────────────────────────────────────────────────────┘
 *
 * Atomic composition — no new primitives:
 *   - `HiringBlock` provides the 628px white card shell + the icon/title/
 *     "More info" header. We pass `viewAllLabel="More info"` instead of the
 *     default "View all".
 *   - `ResumeLearning` renders the hero card (start / continue variants).
 *   - `ProgressBar` renders the 120×10 pastel/emerald progress bars.
 *   - `LearningPathIcon`, `ClockIcon`, `MissionBadgeIcon` from the icon
 *     library — no new SVG assets.
 *
 * Props:
 *   variant          "start" | "progress"                default: "start"
 *                    `start`    → empty progress bars, Start learning CTA
 *                    `progress` → filled bars + Continue learning CTA
 *
 *   // Header
 *   headerIcon       ReactNode — default: <LearningPathIcon size={24} />
 *   headerTitle      string    — default: "Your currently assigned learning path"
 *   moreInfoLabel    string    — default: "More info"
 *   onMoreInfo       function
 *
 *   // Hero card (forwarded to ResumeLearning)
 *   image            string
 *   imageAlt         string
 *   eyebrow          string    — overrides ResumeLearning default
 *   title            string    — overrides ResumeLearning default (course title on hero)
 *   ctaLabel         string    — overrides "Start learning" / "Continue learning"
 *   onCta            function
 *
 *   // Body
 *   contentTitle     string    — 16px DemiBold line under the hero (e.g.
 *                    "The 5 stories every Hiring Manager must tell")
 *
 *   // Time progress row
 *   timeProgress     number   0–100
 *   timeLabel        string   — e.g. "1 hr 30 mins left"
 *
 *   // Missions progress row
 *   missionsProgress number   0–100
 *   missionsLabel    string   — e.g. "0/2 Missions completed"
 *
 *   className        string
 */

import HiringBlock from './HiringBlock'
import ResumeLearning from './ResumeLearning'
import ProgressBar from './ProgressBar'
import { LearningPathIcon, ClockIcon, MissionBadgeIcon } from '../Icons'

// One row of the footer — 16px icon + 120px ProgressBar + 12px DemiBold label.
// Figma gap: 9px. Matches node 15720-303 / 15720-307.
function ProgressRow({ icon, progress, label }) {
  return (
    <div className="flex items-center gap-[9px] shrink-0">
      <span className="shrink-0 inline-flex size-[16px] items-center justify-center text-black">
        {icon}
      </span>
      <ProgressBar progress={progress} className="w-[120px]" />
      <p className="text-xs-strong font-demibold text-black leading-[14px] whitespace-nowrap">
        {label}
      </p>
    </div>
  )
}

export default function AssignedLearningBlock({
  variant = 'start',

  headerIcon,
  headerTitle = 'Your currently assigned learning path',
  moreInfoLabel = 'More info',
  onMoreInfo,

  image,
  imageAlt = '',
  eyebrow,
  title,
  ctaLabel,
  onCta,

  contentTitle = 'The 5 stories every Hiring Manager must tell',

  timeProgress,
  timeLabel,
  missionsProgress,
  missionsLabel,

  className = '',
}) {
  const isProgress = variant === 'progress'
  const resumeVariant = isProgress ? 'continue' : 'start'

  // Sensible per-variant defaults so the common case is a one-liner.
  const resolvedTime      = timeLabel     ?? (isProgress ? '50 mins left' : '1 hr 30 mins left')
  const resolvedMissions  = missionsLabel ?? (isProgress ? '1/2 Missions completed' : '0/2 Missions completed')
  const resolvedTimeProg  = timeProgress     ?? (isProgress ? 50 : 0)
  const resolvedMissProg  = missionsProgress ?? (isProgress ? 50 : 0)

  return (
    <HiringBlock
      icon={headerIcon ?? <LearningPathIcon size={24} />}
      title={headerTitle}
      viewAllLabel={moreInfoLabel}
      onViewAll={onMoreInfo}
      className={className}
    >
      <ResumeLearning
        variant={resumeVariant}
        image={image}
        imageAlt={imageAlt}
        eyebrow={eyebrow}
        title={title}
        ctaLabel={ctaLabel}
        onCta={onCta}
      />

      {/* Footer — content title + two progress rows.
          The outer HiringBlock already provides 24px gap between children, so
          this section just needs its own internal 12px gap between the title
          and the row, and 20px between the two rows (Figma node 15720-302). */}
      <div className="flex flex-col gap-[12px] items-start w-full">
        <p className="text-accent font-demibold text-black leading-[20px]">
          {contentTitle}
        </p>
        <div className="flex flex-wrap gap-x-[20px] gap-y-[12px] items-center">
          <ProgressRow
            icon={<ClockIcon size={16} />}
            progress={resolvedTimeProg}
            label={resolvedTime}
          />
          <ProgressRow
            icon={<MissionBadgeIcon size={16} />}
            progress={resolvedMissProg}
            label={resolvedMissions}
          />
        </div>
      </div>
    </HiringBlock>
  )
}
