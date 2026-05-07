/**
 * NextLevelProgressBlock — "Next level progress" widget
 *
 * Figma node 1808-2343 ("Next lever progress block", 2 variants:
 * Default 411×580 / Co branding 411×616). White rounded-20 card
 * showing the user's current level progress + the 3 tasks needed
 * to reach the next level.
 *
 * Layout (absolute-positioned to match Figma to the px):
 *   • H4 "Next level progress" at (16, 33)
 *   • Top progress frost panel at (16, 81), 380×90:
 *     – 257×16 fully-rounded progress bar (pastel track,
 *       emerald fill at `levelProgress` %)
 *     – 56×36 emerald level badge (StIcon 20px white + 14px
 *       DemiBold white `currentLevel`)
 *     – Caption below: 12px DemiBold "Progress so far X% to
 *       Level N"
 *   • 14px DemiBold "To reach Level N you need to:" at (16, 211)
 *   • 3 task frost panels at (16, 242), 380×90 each, gap-1:
 *     – Badge task → progress bar + 36px `MissionBadgeIcon` +
 *       12px DemiBold caption
 *     – Points task → progress bar (no icon) + 12px Montserrat
 *       Bold caption (matches Figma's deliberate font swap for
 *       the numeric "1.3k" copy)
 *     – Goal task → progress bar + 36px `GoalIcon` + 12px
 *       DemiBold caption
 *   • "More info regarding Points, Badges, Skills and levels"
 *     link at bottom-right, 12px Regular, `text-link` blue
 *
 * Co-branding variant just lifts the card height to 616 (the
 * extra 36px is whitespace — the inner content positions stay
 * pixel-identical to Default).
 *
 * Props:
 *   coBranding       boolean — true → 616px tall    default: false
 *   currentLevel     number  — shown inside the level badge
 *                                                   default: 4
 *   nextLevel        number  — shown in the task header
 *                                                   default: 6
 *   levelProgress    number  — 0–100 fill % for top bar
 *                                                   default: 48
 *   levelCaption     string  default: 'Progress so far 48% to Level 4'
 *   taskHeader       string  default: 'To reach Level 6 you need to:'
 *   tasks            { label, progress }[3]
 *                    — fixed slots: [badges, points, goals]
 *   onMoreInfo       function — fired by the bottom link
 *   moreInfoLabel    string  default: 'More info regarding Points,
 *                                       Badges, Skills and levels'
 *   className        string
 */

import { StIcon, MissionBadgeIcon, GoalIcon } from '../Icons'

const DEFAULT_TASKS = [
  { label: 'Earn 2 more Learning Badges', progress: 48 },
  { label: 'Earn 1.3k more Points',       progress: 48 },
  { label: 'Achieve 0 more Weekly Goals', progress: 100 },
]

// 16px-tall fully-rounded progress bar (this card uses a chunkier
// version than the canonical 10px `ProgressBar`, so it lives inline).
function ProgressBar16({ progress = 0 }) {
  const clamped = Math.min(100, Math.max(0, progress))
  return (
    <div className="relative h-[16px] w-[257px] rounded-[16px] bg-pastel overflow-hidden">
      {clamped > 0 && (
        <div
          className="absolute inset-y-0 left-0 rounded-[16px] bg-emerald"
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  )
}

// 56×36 emerald rounded-5 badge with StIcon + level number
function LevelBadge({ level }) {
  return (
    <div className="w-[56px] h-[36px] bg-emerald rounded-[5px] relative">
      <div className="absolute left-[12px] top-[8px] flex items-center gap-[4px]">
        <span className="size-[20px] inline-flex text-white">
          <StIcon size={20} />
        </span>
        <span className="text-sm-strong font-demibold leading-[18px] text-white">
          {level}
        </span>
      </div>
    </div>
  )
}

// Single task panel — 380×90 frost rounded-5, with progress bar at
// (23, 37), trailing 36px icon (or none), and a caption at (23, 63)
function TaskPanel({ progress, label, icon, montserrat = false }) {
  return (
    <div className="relative w-[380px] h-[90px] bg-frost rounded-[5px]">
      <div className="absolute left-[23px] top-[37px]">
        <ProgressBar16 progress={progress} />
      </div>
      {icon && (
        <div className="absolute left-[312px] top-[27px] size-[36px]">
          {icon}
        </div>
      )}
      <p
        className={[
          'absolute left-[23px] top-[63px] text-[12px] leading-[14.6px] text-black whitespace-nowrap',
          montserrat ? 'font-bold' : 'font-demibold leading-[14px]',
        ].join(' ')}
        style={montserrat ? { fontFamily: 'Montserrat, sans-serif' } : undefined}
      >
        {label}
      </p>
    </div>
  )
}

export default function NextLevelProgressBlock({
  coBranding = false,
  currentLevel = 4,
  nextLevel = 6,
  levelProgress = 48,
  levelCaption = 'Progress so far 48% to Level 4',
  taskHeader = 'To reach Level 6 you need to:',
  tasks = DEFAULT_TASKS,
  onMoreInfo,
  moreInfoLabel = 'More info regarding Points, Badges, Skills and levels',
  className = '',
}) {
  const height = coBranding ? 616 : 580
  const [badgesTask, pointsTask, goalsTask] = [0, 1, 2].map((i) => tasks[i] ?? DEFAULT_TASKS[i])

  return (
    <div
      className={['relative w-[411px] bg-white rounded-[20px]', className].filter(Boolean).join(' ')}
      style={{ height: `${height}px` }}
    >
      {/* H4 heading */}
      <h4 className="absolute left-[16px] top-[33px] text-h4 font-demibold leading-[21.9px] text-black whitespace-nowrap">
        Next level progress
      </h4>

      {/* Top progress panel — frost 380×90 */}
      <div className="absolute left-[16px] top-[81px] w-[380px] h-[90px] bg-frost rounded-[5px]">
        {/* Row: progress bar + level badge, items-center, gap-20 */}
        <div className="absolute left-[39px] top-[18px] flex gap-[20px] items-center">
          <ProgressBar16 progress={levelProgress} />
          <LevelBadge level={currentLevel} />
        </div>
        {/* Caption below — 12px DemiBold, 8px gap from row bottom */}
        <p className="absolute left-[39px] top-[68px] text-[12px] font-demibold leading-[14px] text-black whitespace-nowrap">
          {levelCaption}
        </p>
      </div>

      {/* Task header */}
      <h5 className="absolute left-[16px] top-[211px] text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
        {taskHeader}
      </h5>

      {/* 3 task panels stack — top:242, gap-1 (4px) */}
      <div className="absolute left-[16px] top-[242px] flex flex-col gap-[4px] items-start">
        <TaskPanel
          progress={badgesTask.progress}
          label={badgesTask.label}
          icon={<MissionBadgeIcon size={36} />}
        />
        <TaskPanel
          progress={pointsTask.progress}
          label={pointsTask.label}
          montserrat
        />
        <TaskPanel
          progress={goalsTask.progress}
          label={goalsTask.label}
          icon={<GoalIcon size={36} />}
        />
      </div>

      {/* More info link — bottom-right */}
      <button
        type="button"
        onClick={onMoreInfo}
        className="absolute right-[22px] bottom-[22px] text-xs font-regular leading-[14px] text-link text-right"
      >
        {moreInfoLabel}
      </button>
    </div>
  )
}
