import { LearningPathIcon, ClockIcon, MissionBadgeIcon, InfoIcon } from '../Icons'
import ResumeLearning from './ResumeLearning'
import ProgressBar from './ProgressBar'

/**
 * LearnAssignedBlock — 1280px Learn/Explore page card for the learner's
 * currently assigned learning path (Figma node 16044-27956). Sibling of
 * `AssignedLearningBlock` (the 628px home-page version) — both show the
 * same data but at different geometries:
 *
 *   AssignedLearningBlock  (628 px)  — vertical, composes `HiringBlock` +
 *                                       `ResumeLearning size="home"` (564×317)
 *                                       + two stacked `ProgressBar` rows
 *   LearnAssignedBlock     (1280 px) — horizontal two-column layout: 596×335
 *                                       `ResumeLearning size="learn"` on the
 *                                       left, title + description + due-date
 *                                       + two-up progress row on the right.
 *                                       Header: "Your currently assigned
 *                                       learning path" + ghost "More info" CTA
 *
 * Three states (drives the hero variant + progress values):
 *   start      → ResumeLearning variant="start", both bars at 0
 *   progress   → ResumeLearning variant="continue", time bar at the supplied
 *                progress value, mission bar at 50 (1/2)
 *   completed  → ResumeLearning variant="completed" (Congratulations!),
 *                both bars at 100
 *
 * Atomic composition — every visible part is an existing primitive
 * (`ResumeLearning`, `ProgressBar`, `LearningPathIcon`, `ClockIcon`,
 * `MissionBadgeIcon`, `InfoIcon`). The shell itself is the only layout
 * primitive added.
 *
 * Props:
 *   variant     "start" | "progress" | "completed"   default: "start"
 *
 *   // Header
 *   headerIcon       ReactNode  — default <LearningPathIcon size={24} />
 *   headerTitle      string     — default "Your currently assigned learning path"
 *   moreInfoLabel    string     — default "More info"
 *   onMoreInfo       function
 *
 *   // Hero card (forwarded to ResumeLearning size="learn")
 *   image, imageAlt, eyebrow, title (hero title), ctaLabel, onCta,
 *   centerSlot, availabilityLabel
 *
 *   // Right column
 *   contentTitle     string     — default Figma copy
 *   description      ReactNode  — default Figma copy
 *   dueDate          ReactNode  — default "Complete before: 19th Dec 2026"
 *
 *   // Progress
 *   timeProgress     number     — 0–100; defaults: start 0 / progress 50 / completed 100
 *   timeLabel        string     — defaults follow Figma per state
 *   missionsProgress number     — 0–100; defaults: start 0 / progress 50 / completed 100
 *   missionsLabel    string     — defaults follow Figma per state
 *
 *   className        string
 */
export default function LearnAssignedBlock({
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
  centerSlot,
  availabilityLabel,

  contentTitle = 'The 5 stories every Hiring Manager must tell',
  description = 'Gain insights from both Simon Mullins on optimizing the executive search process. Learn from Johnny Campbell on how to engage candidates effectively, become a Talent Magnet as a hiring manager, and master the art of storytelling for career success. Elevate your leadership recruitment and communication skills with this comprehensive guidance.',
  dueDate,

  timeProgress,
  timeLabel,
  missionsProgress,
  missionsLabel,

  className = '',
}) {
  const isProgress = variant === 'progress'
  const isCompleted = variant === 'completed'

  // Map variant → ResumeLearning hero variant
  const heroVariant = isCompleted ? 'completed' : isProgress ? 'continue' : 'start'

  // Per-state progress + label defaults (match Figma copy exactly)
  const resolvedTime = timeProgress ??
    (isCompleted ? 100 : isProgress ? 50 : 0)
  const resolvedTimeLabel = timeLabel ??
    (isCompleted ? '0 mins left' : isProgress ? '50 mins left' : '1 hr 30 mins left')
  const resolvedMissions = missionsProgress ??
    (isCompleted ? 100 : isProgress ? 50 : 0)
  const resolvedMissionsLabel = missionsLabel ??
    (isCompleted ? '2/2 Missions completed' : isProgress ? '1/2 Missions completed' : '0/2 Missions completed')

  // Default due-date copy reproduces Figma's mixed-size superscript "th".
  const resolvedDueDate = dueDate ?? (
    <>
      <span>Complete before: 19</span>
      <span className="text-[9.03px]">th</span>
      <span>{' Dec 2026'}</span>
    </>
  )

  return (
    <div
      className={`bg-white rounded-[20px] px-[32px] py-[24px] flex flex-col gap-[24px] w-[1280px] ${className}`.trim()}
    >
      {/* Header — title left, ghost "More info" CTA right. Mirrors the
          1280px-card header pattern used elsewhere on the Learn page. */}
      <div className="flex items-center justify-between h-[30px] w-full">
        <div className="flex items-center gap-[12px]">
          <span className="shrink-0 inline-flex size-[24px] text-black">
            {headerIcon ?? <LearningPathIcon size={24} />}
          </span>
          <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
            {headerTitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onMoreInfo}
          className="
            inline-flex items-center justify-center gap-[12px]
            rounded-[4px] px-[16px] py-[8px]
            text-xs-strong font-demibold text-black leading-[14px] whitespace-nowrap
            hover:bg-pear transition-colors
          "
        >
          {moreInfoLabel}
          <span className="shrink-0 inline-flex size-[12px]">
            <InfoIcon size={12} />
          </span>
        </button>
      </div>

      {/* Body — 596×335 hero card on the left, 595px text + progress on
          the right, separated by `justify-between` (24px gap minimum,
          stretches to fill the 1216px content column). */}
      <div className="flex items-start justify-between w-full">
        <ResumeLearning
          size="learn"
          variant={heroVariant}
          image={image}
          imageAlt={imageAlt}
          eyebrow={eyebrow}
          title={title}
          ctaLabel={ctaLabel}
          onCta={onCta}
          centerSlot={centerSlot}
          availabilityLabel={availabilityLabel}
        />

        <div className="flex flex-col items-start justify-between self-stretch w-[595px]">
          {/* Title + description + due date stack (12px gap per Figma) */}
          <div className="flex flex-col gap-[12px] items-start w-full">
            <p className="text-h3 font-demibold text-black leading-[29.3px] w-full">
              {contentTitle}
            </p>
            <p className="text-sm font-regular text-black leading-[18px] w-full">
              {description}
            </p>
            <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
              {resolvedDueDate}
            </p>
          </div>

          {/* Two-up progress row — 132px bars, 9px gap between icon/bar/label,
              20px gap between the two trackers. Pinned to the bottom of the
              right column via `self-stretch` + `justify-between` above. */}
          <div className="flex items-start gap-[20px] w-full">
            <ProgressTracker
              icon={<ClockIcon size={16} />}
              progress={resolvedTime}
              label={resolvedTimeLabel}
            />
            <ProgressTracker
              icon={<MissionBadgeIcon size={16} />}
              progress={resolvedMissions}
              label={resolvedMissionsLabel}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Inline helper — single tracker cell (icon + 132px ProgressBar + label).
// Inlined rather than exported because the geometry (132px bar, 9px gap,
// 12px DemiBold label) is specific to this card; the canonical `ProgressBar`
// is the underlying primitive.
function ProgressTracker({ icon, progress, label }) {
  return (
    <div className="flex items-center gap-[9px]">
      <span className="shrink-0 inline-flex size-[16px] text-black">{icon}</span>
      <ProgressBar progress={progress} className="w-[132px]" />
      <p className="text-xs-strong font-demibold text-black leading-[14px] whitespace-nowrap">
        {label}
      </p>
    </div>
  )
}
