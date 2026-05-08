/**
 * TeamLearningFeedback — 1280 px Insights team-learning feedback card
 * (Figma node 15941-4442).
 *
 * White rounded-20 card composing:
 *   • Header row (`justify-between` w-1218 inner column):
 *       – Left: 32 px `LearningPathIcon` + H3 title (24 px DemiBold) +
 *         indented (pl-56) 14 px Regular caption ("Completed by N users")
 *       – Right: 24 px `XIcon` close button
 *   • Body row (`gap-24 items-start`):
 *       – Left: `SurveyResults variant="questions"` — 6 LP-style sentiment
 *         rows + 4-dot legend (drives the column's intrinsic height)
 *       – Right: `SurveyResults variant="openFeedback"` with
 *         `height={null}` + `self-stretch` so it stretches to match the
 *         left column. The inner scroll viewport uses `flex-1 min-h-0`,
 *         so the overlay scrollbar appears when entries overflow the
 *         stretched height.
 *
 * Pure composition — reuses `LearningPathIcon`, `XIcon` and `SurveyResults`.
 *
 * Props:
 *   icon          ReactNode       default: <LearningPathIcon size={32} />
 *   title         string          default: "Licensed Inclusive Leader"
 *   caption       string          default: "Completed by 211 users"
 *   onClose       function        — close-button handler
 *   questions     { text, number }[]
 *   entries       { date, body }[]
 *   className     string
 */

import { LearningPathIcon, XIcon } from '../Icons'
import SurveyResults from './SurveyResults'

export default function TeamLearningFeedback({
  icon = <LearningPathIcon size={32} />,
  title = 'Licensed Inclusive Leader',
  caption = 'Completed by 211 users',
  onClose,
  questions,
  entries,
  className = '',
}) {
  return (
    <div
      className={`
        w-[1280px] bg-white rounded-[20px] p-[32px]
        flex flex-col items-center
        ${className}
      `}
    >
      <div className="flex flex-col gap-[40px] items-start w-[1218px]">
        {/* Header — title block (left) + close (right) */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[2px] items-start">
            <div className="flex gap-[24px] items-center">
              <span className="shrink-0 size-[32px] inline-flex items-center justify-center">
                {icon}
              </span>
              <h3 className="text-h3 font-demibold text-black leading-[29.3px] whitespace-nowrap">
                {title}
              </h3>
            </div>
            <div className="pl-[56px]">
              <p className="text-sm font-regular text-black leading-[18px] whitespace-nowrap">
                {caption}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 size-[24px] inline-flex items-center justify-center"
          >
            <XIcon size={24} />
          </button>
        </div>

        {/* Body — questions (left) + openFeedback (right, stretched) */}
        <div className="flex gap-[24px] items-start w-full">
          <SurveyResults variant="questions" questions={questions} />
          <SurveyResults
            variant="openFeedback"
            entries={entries}
            height={null}
            width={597}
            className="self-stretch"
          />
        </div>
      </div>
    </div>
  )
}
