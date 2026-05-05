/**
 * QuizQuestionResult — Quiz review card showing a question + its
 * answer status with optional answer breakdown (Figma node 1925-11800,
 * 3 variants: wrong / correct answers / wrong answers).
 *
 * 1062px-wide rounded-5 card with a 1px stroke (emerald when correct,
 * stop red when incorrect) drawn inside via `ring-1 ring-inset`.
 *
 * Header:
 *   - 24px status icon — green check circle (correct) / red cross
 *     circle (incorrect). Raw `checklist-circle.svg?react` /
 *     `fail-filled.svg?react` with `[&_circle]:fill-{token}` /
 *     `[&_path]:fill-white` overrides so the icon palette flips to
 *     emerald / stop instead of the default black + white.
 *   - "Question N" Montserrat Bold 14 black + "Correct" / "Incorrect"
 *     Montserrat Bold 14 emerald / stop.
 *   - In `compact` mode the header is inline with the question text
 *     below (Figma "wrong" variant — no answer breakdown).
 *
 * Answer breakdown (when `options` provided):
 *   Stack of small answer cards (1016 px wide), 9 px gap. Each option
 *   composes the canonical `RadioButton` (size="big") + a 14 px
 *   DemiBold label with optional appended "(Correct answer)" /
 *   "(Your answer)" suffixes per Figma.
 *
 *     state: 'default'        — black-75 ring, unchecked radio
 *     state: 'selected'       — emerald ring, checked radio (the
 *                               user's choice when it was correct)
 *     state: 'correct-answer' — emerald ring, checked radio,
 *                               "(Correct answer)" suffix appended in
 *                               TT Hoves Pro Regular
 *     state: 'user-wrong'     — black-75 ring, FailFilled icon in
 *                               place of radio, "(Your answer)"
 *                               suffix appended
 *
 * Props:
 *   status       'correct' | 'incorrect'
 *   questionNumber number       default 1
 *   question     string         body copy
 *   options      Array<{ label, state }> | undefined
 *                  When omitted the card renders the compact
 *                  "incorrect — header + body only" Figma frame.
 *   className    string
 */

import RadioButton from './RadioButton'
import ChecklistCircleSvg from '../Icons/svg/checklist-circle.svg?react'
import FailFilledSvg from '../Icons/svg/fail-filled.svg?react'

function StatusIcon({ status, size = 24 }) {
  if (status === 'correct') {
    return (
      <ChecklistCircleSvg
        width={size}
        height={size}
        aria-hidden="true"
        className="shrink-0 [&_circle]:fill-emerald [&_path]:fill-white"
      />
    )
  }
  return (
    <FailFilledSvg
      width={size}
      height={size}
      aria-hidden="true"
      className="shrink-0 [&_circle]:fill-stop [&_path]:fill-white"
    />
  )
}

function AnswerCard({ option }) {
  const isCorrect = option.state === 'correct-answer' || option.state === 'selected'
  const isUserWrong = option.state === 'user-wrong'
  const ringColor = isCorrect ? 'ring-emerald' : 'ring-black-75'

  return (
    <div
      className={`flex items-center gap-[20px] p-[20px] rounded-[5px] bg-white ring-1 ring-inset ${ringColor} w-full`}
    >
      {isUserWrong ? (
        <FailFilledSvg
          width={20}
          height={20}
          aria-hidden="true"
          className="shrink-0 [&_circle]:fill-stop [&_path]:fill-white"
        />
      ) : (
        <span className="pointer-events-none">
          <RadioButton
            checked={isCorrect}
            size="big"
            ariaLabel={option.label}
          />
        </span>
      )}

      <p className="flex-1 text-sm-strong font-demibold text-black leading-[18px]">
        {option.label}
        {option.state === 'correct-answer' && (
          <span className="font-regular"> (Correct answer)</span>
        )}
        {option.state === 'user-wrong' && (
          <span className="font-regular"> (Your answer)</span>
        )}
      </p>
    </div>
  )
}

export default function QuizQuestionResult({
  status = 'incorrect',
  questionNumber = 1,
  question = '',
  options,
  className = '',
}) {
  const isCorrect = status === 'correct'
  const compact = !options
  const ringColor = isCorrect ? 'ring-emerald' : 'ring-stop'

  // Header — inline in compact mode, stacked in expanded mode
  const header = (
    <div
      className={`flex ${compact ? 'gap-[12px] items-center flex-wrap' : 'gap-[12px] items-center'}`}
    >
      <StatusIcon status={status} />
      <p
        className="text-black text-sm whitespace-nowrap"
        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, lineHeight: '18px' }}
      >
        Question {questionNumber}
      </p>
      <p
        className={`text-sm whitespace-nowrap ${isCorrect ? 'text-emerald' : 'text-stop'}`}
        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, lineHeight: '18px' }}
      >
        {isCorrect ? 'Correct' : 'Incorrect'}
      </p>
    </div>
  )

  return (
    <div
      className={`flex flex-col p-[20px] rounded-[5px] ring-1 ring-inset ${ringColor} ${className}`}
      style={{ width: 1062 }}
    >
      <div className={`flex flex-col items-start ${compact ? 'gap-[6px]' : 'gap-[28px]'}`}>
        <div className={`flex flex-col items-start ${compact ? 'gap-[6px]' : 'gap-[6px]'} w-full`}>
          {header}
          <p className="text-accent font-demibold text-black leading-[20px]" style={{ width: 1016 }}>
            {question}
          </p>
        </div>

        {options && (
          <div className="flex flex-col gap-[9px] items-start" style={{ width: 1016 }}>
            {options.map((opt, i) => (
              <AnswerCard key={i} option={opt} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
