/**
 * LpFeedbackBlock — 568 px Insights card surfacing learner feedback for
 * a single learning path / course (Figma node 15986-39003).
 *
 * Pure composition over existing primitives:
 *   • `LearningPathIcon` (24 px) — top-left content-type marker
 *   • Inline "View detailed feedback" CTA — top-right text link (12 px
 *     DemiBold black, no border / no fill — Figma renders it as a flat
 *     padded label so we keep that exact treatment)
 *   • H4 title + 14 px Regular caption (e.g. "Completed by N users.")
 *   • Sentiment legend — 3-up row of 24 px face icons (`FaceHappyIcon` in
 *     emerald, `FaceNeutralIcon` in forest, `FaceSadIcon` in stop) + 14 px
 *     DemiBold label, 32 px gap between items
 *   • `SentimentRow` (`type="course"`, `width="full"`) — 3-cell stacked
 *     bar matching the legend (Happy → Neutral → Unhappy)
 *   • "Open feedback" 14 px DemiBold heading + 14 px Regular paragraph
 *     quoting the learner's free-text feedback
 *
 * Card uses `bg-white border border-pistache rounded-[10px] p-[32px]
 * gap-[24px]` and `flex-col items-end` (so the CTA hugs the right edge in
 * its own row but the rest of the content remains left-aligned via
 * `w-full` children).
 *
 * Props:
 *   icon              ReactNode    default: <LearningPathIcon size={24} />
 *   title             string       default: "Licensed Inclusive Leader"
 *   caption           string       default: "Completed by 79 users."
 *   ctaLabel          string       default: "View detailed feedback"
 *   onCtaClick        function
 *   sentimentValues   { stronglyAgree, disagree, stronglyDisagree }   default: { 90, 7, 3 } per Figma
 *   sentimentNumber   "01"…"06"    default: "01" (Figma seed)
 *   feedbackHeading   string       default: "Open feedback"
 *   feedbackQuote     string       default: Figma sample copy
 *   className         string
 */

import { LearningPathIcon, FaceHappyIcon, FaceNeutralIcon, FaceSadIcon } from '../Icons'
import SentimentRow from './SentimentRow'

const DEFAULT_QUOTE =
  '"This guide offers valuable insights into interviewing strategies, highlighting what hiring managers and talent acquisition teams should prioritize in candidates, moving past conventional recruitment methods."'

export default function LpFeedbackBlock({
  icon = <LearningPathIcon size={24} />,
  title = 'Licensed Inclusive Leader',
  caption = 'Completed by 79 users.',
  ctaLabel = 'View detailed feedback',
  onCtaClick,
  sentimentValues,
  sentimentNumber = '01',
  feedbackHeading = 'Open feedback',
  feedbackQuote = DEFAULT_QUOTE,
  className = '',
}) {
  return (
    <div
      className={`
        w-[568px] bg-white border border-pistache rounded-[10px]
        p-[32px] flex flex-col gap-[24px] items-end
        ${className}
      `}
    >
      {/* Header — icon + CTA + title + caption */}
      <div className="flex flex-col gap-[16px] items-start w-full">
        <div className="flex items-start justify-between w-full">
          <span className="shrink-0 size-[24px] inline-flex items-center justify-center">
            {icon}
          </span>
          <button
            type="button"
            onClick={onCtaClick}
            className="
              inline-flex items-center justify-center
              px-[16px] py-[8px] rounded-[4px]
              text-xs-strong font-demibold text-black leading-[14px]
              whitespace-nowrap hover:bg-frost transition-colors
            "
          >
            {ctaLabel}
          </button>
        </div>
        <div className="flex flex-col gap-[2px] w-full">
          <h4 className="text-h4 font-demibold text-black leading-[21.9px]">
            {title}
          </h4>
          <p className="text-sm font-regular text-black leading-[18px]">
            {caption}
          </p>
        </div>
      </div>

      {/* Sentiment block — 3-up legend + full-width course-style stacked bar */}
      <div className="flex flex-col gap-[12px] items-start w-full">
        <div className="flex gap-[32px] items-center">
          <div className="flex gap-[12px] items-center">
            <FaceHappyIcon size={24} className="text-emerald" />
            <span className="text-sm-strong font-demibold text-black leading-[18px]">
              Happy
            </span>
          </div>
          <div className="flex gap-[12px] items-center">
            <FaceNeutralIcon size={24} className="text-forest" />
            <span className="text-sm-strong font-demibold text-black leading-[18px]">
              Neutral
            </span>
          </div>
          <div className="flex gap-[12px] items-center">
            <FaceSadIcon size={24} className="text-stop" />
            <span className="text-sm-strong font-demibold text-black leading-[18px]">
              Unhappy
            </span>
          </div>
        </div>
        <SentimentRow
          type="course"
          number={sentimentNumber}
          values={sentimentValues}
          width="full"
        />
      </div>

      {/* Open feedback */}
      <div className="flex flex-col gap-[4px] items-start w-full">
        <p className="text-sm-strong font-demibold text-black leading-[18px]">
          {feedbackHeading}
        </p>
        <p className="text-sm font-regular text-black leading-[18px]">
          {feedbackQuote}
        </p>
      </div>
    </div>
  )
}
