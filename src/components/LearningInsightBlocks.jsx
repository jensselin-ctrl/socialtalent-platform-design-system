/**
 * LearningInsightBlocks — 1280 px Insights summary cards (Figma frame
 * 16639-6092 "Learning insight blocks").
 *
 * Single component, four `variant` flavours. The shell is always the
 * same: 1280 px white rounded-20 card with 32 px padding and 60 px gap
 * between the header and the body sections. The header pairs a 32 px
 * icon + H3 title with a 14 px Regular caption indented `pl-[56px]` to
 * align under the title. Optional top-right CTA (used by `userSentiment`'s
 * "View all" link). The body composes the existing chart / feedback
 * primitives:
 *
 *   `learningDetails`     — `LearningPathIcon` + "Company learning details"
 *                           header. 3 sections: `LearningGraphs` of types
 *                           `assigned`, `lpMostCompleted`, `weeklyEngagement`.
 *   `practiceHub`         — `AiPoweredIcon` + "Company practice hub
 *                           details" header. 2 sections: `LearningGraphs`
 *                           of types `recruiting`, `hiring`.
 *   `skillsDevelopment`   — `AchievementIcon` + "Company skills
 *                           development" header. 1 section: `LearningGraphs`
 *                           type `skills`.
 *   `userSentiment`       — `FaceHappyIcon` (emerald) + "Company user
 *                           sentiment" header + top-right "View all" text
 *                           link. Body: 2-up flex row of `LpFeedbackBlock`
 *                           cards (`gap-24`).
 *
 * Pure composition over `LearningGraphs`, `LpFeedbackBlock`, and the
 * canonical icon set — no new primitives.
 *
 * Props:
 *   variant         "learningDetails" | "practiceHub" | "skillsDevelopment" | "userSentiment"   default: "learningDetails"
 *   icon            ReactNode                  defaults per variant
 *   title           string                     defaults per variant
 *   caption         string                     defaults per variant
 *   sections        array                      override default body sections (see below)
 *   headerAction    ReactNode                  optional top-right element (replaces the default "View all" on userSentiment)
 *   sentimentBlocks { title, caption, sentimentNumber?, sentimentValues?, feedbackQuote }[]   userSentiment only
 *   onViewAll       function                   userSentiment "View all" handler
 *   nudge           boolean | NudgeBlocksProps[]   optional row of 3 `NudgeBlocks` inserted after the first body section. `true` seeds the Figma sample copy (Warning / Calender / Content icons)
 *   className       string
 */

import { Fragment } from 'react'
import { LearningPathIcon, AiPoweredIcon, AchievementIcon, FaceHappyIcon, WarningIcon, CalenderIcon, ContentIcon } from '../Icons'
import Button from './Button'
import LearningGraphs from './LearningGraphs'
import LpFeedbackBlock from './LpFeedbackBlock'
import NudgeBlocks from './NudgeBlocks'

const VARIANT_DEFAULTS = {
  learningDetails: {
    icon: <LearningPathIcon size={32} />,
    title: 'Company learning details',
    caption: 'Overview of all learning conducted on the platform',
    sections: [
      {
        title: 'Currently assigned learning path',
        caption: 'Distribution by progress status %.',
        chartType: 'assigned',
      },
      {
        title: 'Most-engaged learning paths',
        caption: 'Distribution by hours spent learning',
        chartType: 'lpMostCompleted',
      },
      {
        title: 'Avg. time spent learning per user/week',
        caption: 'Distribution per amount of average minutes/per week',
        chartType: 'weeklyEngagement',
      },
    ],
  },
  practiceHub: {
    icon: <AiPoweredIcon size={32} />,
    title: 'Company practice hub details',
    caption: 'Overview of all AI activities conducted on the practise hub.',
    sections: [
      {
        title: 'Recruiting AI activities',
        caption: 'Distribution by mount of completions.',
        chartType: 'recruiting',
      },
      {
        title: 'Hiring AI activities',
        caption: 'Distribution by mount of completions.',
        chartType: 'hiring',
      },
    ],
  },
  skillsDevelopment: {
    icon: <AchievementIcon size={32} />,
    title: 'Company skills development',
    caption: 'Overview of all skill development in the company.',
    sections: [
      {
        title: 'Skills categories',
        caption: 'Distribution by points',
        chartType: 'skills',
      },
    ],
  },
  userSentiment: {
    icon: <FaceHappyIcon size={32} className="text-emerald" />,
    title: 'Company user sentiment',
    caption: 'User feedback on the Learning Paths with most completions.',
  },
}

const DEFAULT_NUDGES = [
  {
    icon: <WarningIcon size={20} />,
    title: 'Learners falling behind',
    description:
      '{X} users have not started or completed less than 40% of their learning path. Would you like to send them a reminder email?',
  },
  {
    icon: <CalenderIcon size={20} />,
    title: 'Completion deadline approaching',
    description:
      '{X} users have less than 2 weeks left to complete their learning path. Would you like to send them a nudge email?',
  },
  {
    icon: <ContentIcon size={20} />,
    title: 'Celebrate learner success',
    description:
      '{X} users have successfully completed their assigned learning path. Would you like to send them a congratulatory email?',
  },
]

const DEFAULT_SENTIMENT_BLOCKS = [
  {
    title: 'Neurodiversity Awareness Learning Path for Managers',
    caption: 'Completed by 187 users.',
    sentimentValues: { stronglyAgree: 94, disagree: 5, stronglyDisagree: 1 },
    feedbackQuote:
      '"This guide offers valuable insights into interviewing strategies, highlighting what hiring managers and talent acquisition teams should prioritize in candidates, moving past conventional recruitment methods."',
  },
  {
    title: 'Licensed Psychological Safety Leader',
    caption: 'Completed by 125 users.',
    sentimentValues: { stronglyAgree: 93, disagree: 4, stronglyDisagree: 3 },
    feedbackQuote:
      'This resource provides essential tips on interviewing techniques, focusing on what managers and talent acquisition should seek in candidates, enabling a shift from traditional hiring practices.',
  },
]

function ChartSection({ title, caption, chartType }) {
  return (
    <div className="flex flex-col gap-[24px] items-start w-[1216px]">
      <div className="flex flex-col gap-[2px] items-start">
        <h4 className="text-h4 font-demibold text-black leading-[21.9px]">{title}</h4>
        <p className="text-sm font-regular text-black leading-[18px]">{caption}</p>
      </div>
      <LearningGraphs type={chartType} />
    </div>
  )
}

export default function LearningInsightBlocks({
  variant = 'learningDetails',
  icon,
  title,
  caption,
  sections,
  headerAction,
  sentimentBlocks = DEFAULT_SENTIMENT_BLOCKS,
  onViewAll,
  nudge = false,
  className = '',
}) {
  const nudgeItems = nudge === true ? DEFAULT_NUDGES : Array.isArray(nudge) ? nudge : null
  const nudgeRow = nudgeItems ? (
    <div className="flex items-start justify-between w-[1216px]">
      {nudgeItems.map((n, i) => (
        <NudgeBlocks key={i} {...n} />
      ))}
    </div>
  ) : null
  const config = VARIANT_DEFAULTS[variant] ?? VARIANT_DEFAULTS.learningDetails
  const resolvedIcon = icon ?? config.icon
  const resolvedTitle = title ?? config.title
  const resolvedCaption = caption ?? config.caption
  const resolvedSections = sections ?? config.sections
  const isSentiment = variant === 'userSentiment'

  // Default header action for userSentiment is the canonical ghost Button.
  const resolvedHeaderAction =
    headerAction ??
    (isSentiment ? (
      <Button intent="ghost" onClick={onViewAll}>
        View all
      </Button>
    ) : null)

  // Header column — icon+title row + indented caption row.
  const headerColumn = (
    <div className="flex flex-col gap-[2px] items-start">
      <div className="flex gap-[24px] items-center">
        <span className="shrink-0 size-[32px] inline-flex items-center justify-center">
          {resolvedIcon}
        </span>
        <h3 className="text-h3 font-demibold text-black leading-[29.3px] whitespace-nowrap">
          {resolvedTitle}
        </h3>
      </div>
      <div className="pl-[56px]">
        <p className="text-sm font-regular text-black leading-[18px] whitespace-nowrap">
          {resolvedCaption}
        </p>
      </div>
    </div>
  )

  return (
    <div
      className={`
        w-[1280px] bg-white rounded-[20px] p-[32px]
        flex flex-col items-end
        ${className}
      `}
    >
      <div className="flex flex-col gap-[60px] items-start w-[1216px]">
        {/* Header row — title block (left) + optional headerAction (right) */}
        {resolvedHeaderAction ? (
          <div className="flex items-start justify-between w-full">
            {headerColumn}
            {resolvedHeaderAction}
          </div>
        ) : (
          headerColumn
        )}

        {/* Body — chart sections OR sentiment block grid; nudge row (if any)
            is inserted after the first body item, matching Figma 16639-6171. */}
        {isSentiment ? (
          <>
            <div className="flex gap-[24px] items-start">
              {sentimentBlocks.map((block, i) => (
                <LpFeedbackBlock
                  key={i}
                  title={block.title}
                  caption={block.caption}
                  ctaLabel={block.ctaLabel ?? 'View detailed feedback'}
                  sentimentNumber={block.sentimentNumber}
                  sentimentValues={block.sentimentValues}
                  feedbackQuote={block.feedbackQuote}
                />
              ))}
            </div>
            {nudgeRow}
          </>
        ) : (
          resolvedSections.map((section, i) => (
            <Fragment key={i}>
              <ChartSection
                title={section.title}
                caption={section.caption}
                chartType={section.chartType}
              />
              {i === 0 && nudgeRow}
            </Fragment>
          ))
        )}
      </div>
    </div>
  )
}
