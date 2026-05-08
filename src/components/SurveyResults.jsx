/**
 * SurveyResults — Insights survey-results panel (Figma node 15939-4067,
 * 2 variants: `questions` / `openFeedback`).
 *
 *   variant="questions" — H4 "User feedback scores" + a stack of question
 *     rows (14 px Regular wording above a full-width `SentimentRow type="lp"`
 *     stacked bar) + a 4-dot "Survey options" legend below.
 *
 *   variant="openFeedback" — 597 × 720 px column, 36 px left inset,
 *     H4 "Open feedback" + a scrollable list of dated feedback entries
 *     (DemiBold date + Regular paragraph). Right-edge overlay `Scrollbar`
 *     drives off the actual scroll position via `useRef` + a scroll
 *     listener (mirrors the existing `AiChatSidebar` / `FeedbackBlock`
 *     overlay pattern). Items live in a `w-[553px]` inner column so the
 *     paragraphs wrap inside the 4 px scrollbar gutter.
 *
 * Reuses `SentimentRow` (questions) and `Scrollbar` (openFeedback). The
 * "Survey options" legend is inlined since it's a distinct 4-dot palette
 * (emerald / pistache / warning / stop) that doesn't overlap with the
 * SentimentRow's forest "Disagree" cell colour by design.
 *
 * Props:
 *   variant       "questions" | "openFeedback"   default: "questions"
 *
 *   // questions
 *   heading       string                         default: "User feedback scores"
 *   questions     { text, number }[]             default: 6 Figma seed rows
 *   showLegend    boolean                        default: true
 *
 *   // openFeedback
 *   feedbackHeading string                       default: "Open feedback"
 *   entries       { date, body }[]               default: 11 Figma seed entries
 *   height        number                         default: 720
 *   width         number                         default: 597
 *
 *   className     string
 */

import { useEffect, useRef, useState } from 'react'
import SentimentRow from './SentimentRow'
import Scrollbar from './Scrollbar'

const DEFAULT_QUESTIONS = [
  { number: '01', text: 'I have gotten better at using different assessment tools and designing assessment processes to find the best candidates for each role.' },
  { number: '02', text: 'I have improved my ability to align with my team and recruiters to create fair, unbiased, and effective hiring processes.' },
  { number: '03', text: 'I feel more confident in using competency-based and situational questions to assess how candidates handle real-world job challenges.' },
  { number: '04', text: 'I feel more prepared to act as a Talent Business Partner by developing strategic talent plans that align with business goals and support long-term hiring needs.' },
  { number: '05', text: 'I feel more capable of creating hiring plans that include clear job requirements, skills-based analyses, and strategies to close skill gaps.' },
  { number: '06', text: 'I feel more prepared to act as a Talent Business Partner by developing strategic talent plans that align with business goals and support long-term hiring needs.' },
]

const DEFAULT_FEEDBACK_ENTRIES = [
  { date: '25 December 2025', body: 'This guide offers valuable insights into interviewing strategies, highlighting what hiring managers and talent acquisition teams should prioritize in candidates, moving past conventional recruitment methods.' },
  { date: '15 December 2025', body: 'This resource provides essential tips on interviewing techniques, focusing on what managers and talent acquisition should seek in candidates, enabling a shift from traditional hiring practices.' },
  { date: '20 December 2025', body: 'Discover a wealth of practical advice on interviewing methods, detailing what managers and talent acquisition professionals should consider in candidates, allowing for a departure from standard recruitment approaches.' },
  { date: '22 December 2025', body: 'Gain access to crucial information on interviewing techniques, emphasizing what hiring managers and talent acquisition should look for in candidates, which helps to transcend traditional recruitment strategies.' },
  { date: '18 December 2025', body: 'This compilation shares significant insights into interviewing techniques, outlining what managers and talent acquisition teams should focus on in candidates, moving beyond the usual recruitment methods.' },
  { date: '30 December 2025', body: 'Explore a range of useful information on interviewing strategies, detailing what managers and talent acquisition should prioritize in candidates, facilitating a move away from traditional hiring practices.' },
  { date: '28 December 2025', body: 'This guide provides essential insights into interviewing techniques, focusing on what hiring managers and talent acquisition should seek in candidates, allowing for a shift from conventional recruitment methods.' },
  { date: '24 December 2025', body: 'Uncover valuable information on interviewing techniques, highlighting what managers and talent acquisition should look for in candidates, which enables a departure from traditional hiring practices.' },
  { date: '26 December 2025', body: 'This resource offers practical advice on interviewing strategies, emphasizing what hiring managers and talent acquisition should prioritize in candidates, moving beyond standard recruitment methods.' },
  { date: '27 December 2025', body: 'This guide shares important insights into interviewing techniques, outlining what managers and talent acquisition teams should focus on in candidates, facilitating a shift from traditional hiring practices.' },
  { date: '29 December 2025', body: 'Gain access to crucial information on interviewing strategies, detailing what hiring managers and talent acquisition should look for in candidates, which helps to transcend conventional recruitment methods.' },
]

// 4-dot survey options legend. Forest (Disagree) is the SentimentRow bar
// colour; Figma's legend opts for warning here for visual contrast with
// the forest bar segment — kept as-is for fidelity.
const LEGEND = [
  { label: 'Strongly agree', color: '#147D5C' },     // emerald
  { label: 'Agree', color: '#CBE8C5' },              // pistache
  { label: 'Disagree', color: '#E1931D' },           // warning
  { label: 'Strongly disagree', color: '#D91919' },  // stop
]

function QuestionsVariant({ heading, questions, showLegend, className }) {
  // Lock the column to 597 px so paragraphs wrap at the same width as
  // the SentimentRows below them. Without this, flex-parents (e.g.
  // `TeamLearningFeedback`'s body row) let the column expand to fit
  // unwrapped text and the layout drifts.
  return (
    <div className={`flex flex-col gap-[20px] items-start w-[597px] shrink-0 ${className}`}>
      <p className="text-h4 font-demibold text-black leading-[21.9px]">{heading}</p>
      {questions.map((q, i) => (
        <div key={i} className="flex flex-col gap-[8px] items-start w-full">
          <p className="text-sm font-regular text-black leading-[18px] w-full">{q.text}</p>
          <SentimentRow type="lp" number={q.number} className="w-[597px] shrink-0" />
        </div>
      ))}
      {showLegend && (
        <div className="flex gap-[24px] items-center">
          <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
            Survey options
          </p>
          <div className="flex gap-[16px] items-center">
            {LEGEND.map((item) => (
              <div key={item.label} className="flex gap-[8px] items-center">
                <span
                  className="size-[16px] rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs font-regular text-forest leading-[14px] whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function OpenFeedbackVariant({ heading, entries, height, width, className }) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ thumbRatio: 1, progress: 0 })

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const update = () => {
      const ratio = el.clientHeight / el.scrollHeight
      const max = el.scrollHeight - el.clientHeight
      const progress = max > 0 ? el.scrollTop / max : 0
      setScroll({ thumbRatio: Math.min(1, ratio), progress })
    }
    update()
    el.addEventListener('scroll', update)
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [entries])

  const showScrollbar = scroll.thumbRatio < 1
  // `height === null` lets the parent control sizing (e.g. inside
  // `TeamLearningFeedback` where the panel is `self-stretch`). The inner
  // viewport uses `flex-1 min-h-0` so it fills whatever vertical space
  // the parent gives, regardless of mode.
  const heightStyle = height === null ? undefined : height

  return (
    <div
      className={`flex flex-col gap-[26px] items-start pl-[36px] ${className}`}
      style={{ width, height: heightStyle }}
    >
      <p className="text-h4 font-demibold text-black leading-[21.9px] w-full shrink-0">{heading}</p>
      <div className="relative w-full flex-1 min-h-0">
        <div
          ref={scrollRef}
          className="absolute inset-0 overflow-y-auto overflow-x-clip scrollbar-hide"
        >
          <div className="flex flex-col gap-[24px] items-start w-[553px]">
            {entries.map((entry, i) => (
              <div key={i} className="flex flex-col gap-[4px] items-start w-full">
                <p className="text-sm font-demibold text-black leading-[18px]">
                  {entry.date}
                </p>
                <p className="text-sm font-regular text-black leading-[18px]">
                  {entry.body}
                </p>
              </div>
            ))}
          </div>
        </div>
        {showScrollbar && (
          <div className="absolute right-0 top-0 bottom-0 flex items-stretch pointer-events-none">
            <Scrollbar
              className="h-full"
              thumbRatio={scroll.thumbRatio}
              scrollProgress={scroll.progress}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default function SurveyResults({
  variant = 'questions',
  heading = 'User feedback scores',
  questions = DEFAULT_QUESTIONS,
  showLegend = true,
  feedbackHeading = 'Open feedback',
  entries = DEFAULT_FEEDBACK_ENTRIES,
  height = 720,
  width = 597,
  className = '',
}) {
  if (variant === 'openFeedback') {
    return (
      <OpenFeedbackVariant
        heading={feedbackHeading}
        entries={entries}
        height={height}
        width={width}
        className={className}
      />
    )
  }
  return (
    <QuestionsVariant
      heading={heading}
      questions={questions}
      showLegend={showLegend}
      className={className}
    />
  )
}
