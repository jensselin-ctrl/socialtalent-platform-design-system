/**
 * FeedbackBlock — Cara feedback panel (Figma 15057-14172, 5 variants).
 *
 * 846×476 frost-filled rounded-20 card with 80×40 padding. Every variant
 * shares the same Cara avatar header (60px photo + 24px DemiBold forest
 * "Cara"); the body slot below swaps per variant:
 *
 *   variant="default"          → multi-paragraph forest 18 px DemiBold body
 *                                ("Hi Jens," + interview-feedback narrative).
 *   variant="agreeOrNot"       → "Are you surprised by this feedback?"
 *                                heading + 4-up `SurveyOption size="small"`
 *                                row + `TextInput type="textarea"` "Tell us
 *                                why" + bottom-right ocean "Submit feedback"
 *                                small `Button alt`.
 *   variant="trainingRec"      → "We recommend checking out…" heading +
 *                                two `LearningBlockFeedback` cards (Video +
 *                                Activity).
 *   variant="submitted"        → header + "Feedback submitted successfully!"
 *                                heading + centred 60 px emerald-tinted
 *                                `checklist-circle.svg` disc.
 *   variant="multipleIssues"   → 312 px-tall scroll viewport pairing the
 *                                long-form body with the canonical
 *                                `Scrollbar` overlay so multiple feedback
 *                                moments stay inside the fixed card height.
 *
 * Atomic composition: reuses `Avatar variant="photo-feedback"` (60 px
 * circular Cara photo), `SurveyOption size="small"`, `TextInput
 * type="textarea"`, `Button` (alt small for Submit feedback / primary normal
 * for Learning block CTAs via `LearningBlockFeedback`), `Scrollbar`, and
 * the raw `checklist-circle.svg?react` (tinted `[&_circle]:fill-emerald`
 * — same convention as `SurveyOption`).
 */
import { useRef, useState, useEffect } from 'react'
import Avatar from './Avatar'
import SurveyOption from './SurveyOption'
import TextInput from './TextInput'
import Button from './Button'
import Scrollbar from './Scrollbar'
import LearningBlockFeedback from './LearningBlockFeedback'
import ChecklistCircleSvg from '../Icons/svg/checklist-circle.svg?react'

const FOREST_BODY = 'text-h4 font-demibold leading-[21.9px] text-forest'

const DEFAULT_PARAGRAPHS = [
  'Hi Jens,',
  '',
  'During the interview, you mentioned another applicant’s background. Sharing information about other candidates or internal processes can breach confidentiality and affect how professional and fair the process feels.',
  '',
  'The moment I’m referring to is when the candidate said : “In my last role, I redesigned our onboarding program, which improved retention by 12%.”',
  'And you replied: “That’s great. The previous applicant actually didn’t even have a degree and focused too much on theory. It’s good to hear you have hands-on experience.”',
]

const MULTIPLE_PARAGRAPHS = [
  'Hi Jens,',
  '',
  'During the interview, you mentioned another applicant’s background. Sharing information about other candidates or internal processes can breach confidentiality and affect how professional and fair the process feels.',
  '',
  'The first moment I’m referring to is when the candidate said : “In my last role, I redesigned our onboarding program, which improved retention by 12%.”',
  'And you replied: “That’s great. The previous applicant actually didn’t even have a degree and focused too much on theory. It’s good to hear you have hands-on experience.”',
  '',
  'The moment I’m referring to is when the candidate said : “In my last role, I redesigned our onboarding program, which improved retention by 12%.”',
  'And you replied: “That’s great. The previous applicant actually didn’t even have a degree and focused too much on theory. It’s good to hear you have hands-on experience.”',
]

const SURVEY_LABELS = ['Very surprised', 'Somewhat', 'A little', 'Not at all']

function Paragraphs({ items }) {
  return (
    <div className={FOREST_BODY}>
      {items.map((line, i) => (
        <p key={i} className="leading-[21.9px]">
          {line === '' ? '​' : line}
        </p>
      ))}
    </div>
  )
}

export default function FeedbackBlock({
  variant = 'default',
  name = 'Cara',
  avatarSrc,
  surveyLabels = SURVEY_LABELS,
  selectedSurvey,
  onSurveyChange,
  noteValue = '',
  onNoteChange,
  onSubmit,
  trainingCards,
  className = '',
}) {
  const isSubmitted = variant === 'submitted'

  const Header = (
    <div
      className={
        isSubmitted
          ? 'flex flex-col gap-[24px] items-start w-full'
          : 'flex gap-[12px] items-center'
      }
    >
      <div className="flex gap-[12px] items-center">
        <Avatar variant="photo-feedback" src={avatarSrc} alt={name} />
        <p className="text-h3 font-demibold leading-[29.3px] text-forest whitespace-nowrap">
          {name}
        </p>
      </div>
      {isSubmitted && (
        <p className="text-h4 font-demibold leading-[21.9px] text-forest">
          Feedback submitted successfully!
        </p>
      )}
    </div>
  )

  return (
    <div
      className={[
        'bg-frost rounded-[20px] w-[846px] h-[476px] px-[80px] py-[40px] flex flex-col',
        isSubmitted ? 'items-center gap-[80px]' : 'items-start gap-[24px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {Header}

      {variant === 'default' && <Paragraphs items={DEFAULT_PARAGRAPHS} />}

      {variant === 'agreeOrNot' && (
        <AgreeOrNotBody
          surveyLabels={surveyLabels}
          selectedSurvey={selectedSurvey}
          onSurveyChange={onSurveyChange}
          noteValue={noteValue}
          onNoteChange={onNoteChange}
          onSubmit={onSubmit}
        />
      )}

      {variant === 'trainingRec' && <TrainingRecBody cards={trainingCards} />}

      {variant === 'submitted' && (
        <ChecklistCircleSvg
          width={60}
          height={60}
          aria-hidden="true"
          className="[&_circle]:fill-emerald shrink-0"
        />
      )}

      {variant === 'multipleIssues' && (
        <MultipleIssuesBody paragraphs={MULTIPLE_PARAGRAPHS} />
      )}
    </div>
  )
}

function AgreeOrNotBody({
  surveyLabels,
  selectedSurvey,
  onSurveyChange,
  noteValue,
  onNoteChange,
  onSubmit,
}) {
  const [internalSelected, setInternalSelected] = useState(null)
  const [internalNote, setInternalNote] = useState('')
  const selected = selectedSurvey ?? internalSelected
  const note = onNoteChange ? noteValue : internalNote
  const setSelected = onSurveyChange ?? setInternalSelected
  const setNote = onNoteChange ?? setInternalNote

  return (
    <div className="flex flex-col gap-[16px] items-start w-full">
      <p className="text-h4 font-demibold leading-[21.9px] text-forest w-full">
        Are you surprised by this feedback?
      </p>

      <div className="flex items-start justify-between w-full">
        {surveyLabels.map((label, i) => (
          <SurveyOption
            key={label}
            label={label}
            size="small"
            selected={selected === i}
            onChange={() => setSelected(i)}
          />
        ))}
      </div>

      <div className="flex flex-col gap-[12px] items-end w-full">
        <TextInput
          type="textarea"
          value={note}
          onChange={setNote}
          placeholder="Tell us why"
          minHeight={120}
          width="100%"
        />
        <Button variant="primary" alt size="small" onClick={onSubmit}>
          Submit feedback
        </Button>
      </div>
    </div>
  )
}

function TrainingRecBody({ cards }) {
  return (
    <>
      <p className="text-h4 font-demibold leading-[21.9px] text-forest w-full">
        We recommend checking out one of the following before your next interview:
      </p>
      {cards
        ? cards.map((c, i) => <LearningBlockFeedback key={i} {...c} />)
        : (
          <>
            <LearningBlockFeedback variant="video" />
            <LearningBlockFeedback variant="activity" />
          </>
        )}
    </>
  )
}

function MultipleIssuesBody({ paragraphs }) {
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ ratio: 1, progress: 0 })

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const update = () => {
      const { clientHeight, scrollHeight, scrollTop } = el
      if (scrollHeight <= clientHeight) {
        setScrollState({ ratio: 1, progress: 0 })
        return
      }
      setScrollState({
        ratio: clientHeight / scrollHeight,
        progress: scrollTop / (scrollHeight - clientHeight),
      })
    }
    update()
    el.addEventListener('scroll', update)
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  return (
    <div className="relative w-full h-[312px]">
      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto scrollbar-hide pr-[20px]"
      >
        <div className="w-[668px]">
          <Paragraphs items={paragraphs} />
        </div>
      </div>
      <div className="absolute right-0 top-0 bottom-0 flex items-stretch pointer-events-none">
        <Scrollbar
          thumbRatio={scrollState.ratio}
          scrollProgress={scrollState.progress}
        />
      </div>
    </div>
  )
}
