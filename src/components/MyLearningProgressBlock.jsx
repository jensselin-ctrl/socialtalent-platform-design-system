/**
 * MyLearningProgressBlock — Home-page assigned-learning card with CTAs
 *
 * Figma node 1788-5903 ("My learning progress block"). 845px white
 * rounded-20 card that wraps the metadata-only{' '}
 * `AssignedLearningInfoBlock` on the left and a vertical column of
 * two CTAs on the right:
 *   • Top-right: "More info" ghost button + 12px `InfoIcon`
 *   • Bottom-right: "Resume my learning" primary emerald button +
 *     16px play-filled icon (white circle + emerald triangle —
 *     same two-tone override pattern as `Trailer` /
 *     `MyNotificationsBlock`)
 *
 * Layout:
 *   `flex items-end justify-between p-[40px]`. The right column uses
 *   `self-stretch flex flex-col items-end justify-between` so the
 *   two buttons pin to the top-right and bottom-right corners while
 *   the left info block governs the card's intrinsic height.
 *
 * All `AssignedLearningInfoBlock` props (`type` / `state` / `beta` /
 * `brand` / `title` / `dueDate` / `timeLeft` / `timePercent` /
 * `unitsTotal` / `unitsCompleted` / `unitsPercent`) are forwarded
 * through so callers can configure the metadata block without
 * piercing past this wrapper.
 *
 * Props:
 *   ...AssignedLearningInfoBlock props (forwarded)
 *
 *   onMoreInfo       function — fired by the top-right ghost CTA
 *   moreInfoLabel    string   default: 'More info'
 *
 *   onResume         function — fired by the bottom-right primary CTA
 *   resumeLabel      string   default: 'Resume my learning'
 *
 *   className        string
 */

import { InfoIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'
import Button from './Button'
import AssignedLearningInfoBlock from './AssignedLearningInfoBlock'

// White circle + emerald triangle — same override pattern used by
// Trailer / MyNotificationsBlock so the play glyph reads correctly
// on the emerald button background. Accepts `size` so the canonical
// `Button.iconRight` can inject the correct icon size.
function PlayInCircle({ size = 16 }) {
  return (
    <PlayFilledSvg
      width={size}
      height={size}
      className="[&_circle]:fill-white [&_path]:fill-emerald"
      aria-hidden="true"
    />
  )
}

export default function MyLearningProgressBlock({
  // AssignedLearningInfoBlock passthrough
  type,
  state,
  beta,
  brand,
  title,
  dueDate,
  timeLeft,
  timePercent,
  unitsTotal,
  unitsCompleted,
  unitsPercent,

  onMoreInfo,
  moreInfoLabel = 'More info',

  onResume,
  resumeLabel = 'Resume my learning',

  className = '',
}) {
  return (
    <div
      className={[
        'bg-white rounded-[20px] w-[845px] p-[40px]',
        'flex items-end justify-between',
        className,
      ].filter(Boolean).join(' ')}
    >
      <AssignedLearningInfoBlock
        type={type}
        state={state}
        beta={beta}
        brand={brand}
        title={title}
        dueDate={dueDate}
        timeLeft={timeLeft}
        timePercent={timePercent}
        unitsTotal={unitsTotal}
        unitsCompleted={unitsCompleted}
        unitsPercent={unitsPercent}
      />

      {/* Right column — More info pinned top-right, Resume pinned
          bottom-right. `self-stretch` overrides the parent's
          `items-end` so the column fills the card height; the
          inner `justify-between` then pushes the two CTAs apart. */}
      <div className="self-stretch flex flex-col items-end justify-between shrink-0">
        <Button
          intent="ghost"
          size="small"
          iconRight={<InfoIcon />}
          onClick={onMoreInfo}
        >
          {moreInfoLabel}
        </Button>
        <Button
          iconRight={<PlayInCircle />}
          onClick={onResume}
        >
          {resumeLabel}
        </Button>
      </div>
    </div>
  )
}
