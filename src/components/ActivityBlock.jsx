import { AiPoweredIcon, ClockIcon, ArrowRightIcon, ShowIcon } from '../Icons'
import Button from './Button'

/**
 * ActivityBlock — Practice "Activity" card (Figma node 10534-18276,
 * 3 variants: Default / Continue / Completed).
 *
 * Two-column white card with a 40px gutter and a 160px gap between
 * columns. Left column (200px tall, ~500px wide) holds:
 *   • 24px `AiPoweredIcon` + 18px DemiBold title row
 *   • Flex-grow body that pushes the description to the top and the
 *     `ClockIcon` + duration meta to the bottom (`justify-between`).
 *
 * Right column (200×541px, items-end + justify-between):
 *   • "Skills covered" 16px DemiBold heading + flex-wrap pistache
 *     skill pills (`bg-pistache rounded-[12.5px] px-4 py-1`).
 *   • Bottom-right CTA cluster — varies by `state`:
 *       - "default"   → emerald `Button` "Start activity" + Arrow
 *       - "continue"  → emerald `Button` "Continue activity" + Arrow
 *       - "completed" → ocean outlined `Button variant="secondary" alt`
 *                       "Review last attempt" + Show icon, alongside
 *                       an emerald `Button` "Repeat activity" + Arrow
 *
 * Atomic composition: every CTA is the canonical `Button` component
 * — `size="normal"` already matches Figma's 20/12 padding + 16px gap
 * + 4px radius spec, and `variant="secondary" alt` produces the white
 * + ocean outlined "Review last attempt" pill exactly. Icons come
 * from the icon library (`AiPoweredIcon`, `ClockIcon`, `ArrowRightIcon`,
 * `ShowIcon`). The skill pills are inlined static tags — `FilterButton`
 * and `SearchTag` both add interactive affordances (active toggle / ×
 * remove) that the Figma static tag doesn't have.
 *
 * Usage:
 *   <ActivityBlock />                                  {/* Default *\/}
 *   <ActivityBlock state="continue" onContinue={…} />
 *   <ActivityBlock state="completed" onReview={…} onRepeat={…} />
 */

const DEFAULT_SKILLS = [
  'Candidate Experience',
  'Inclusive Hiring',
  'Interviewing',
  'Screening & Shortlisting',
  'Talent Advisory',
]

const DEFAULT_DESCRIPTION =
  'This simulation sharpens your ability to ask behavioral questions that dig deep into a candidate’s work history. Practice identifying specific examples, analyzing their relevance to the role, and assessing the candidate’s problem-solving abilities.'

export default function ActivityBlock({
  state = 'default',
  title = 'Behavioral Deep Dive',
  description = DEFAULT_DESCRIPTION,
  duration = '10 min',
  skills = DEFAULT_SKILLS,
  skillsLabel = 'Skills covered',
  onStart,
  onContinue,
  onReview,
  onRepeat,
  startLabel = 'Start activity',
  continueLabel = 'Continue activity',
  reviewLabel = 'Review last attempt',
  repeatLabel = 'Repeat activity',
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-[20px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] flex gap-[160px] items-start p-[40px] ${className}`.trim()}
    >
      {/* Left column — title + description + clock meta */}
      <div className="flex flex-col gap-[24px] h-[200px] items-start shrink-0">
        <div className="flex gap-[16px] items-start w-full">
          <span className="shrink-0 inline-flex size-[24px] text-black">
            <AiPoweredIcon size={24} />
          </span>
          <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
            {title}
          </p>
        </div>

        <div className="flex flex-col flex-1 items-start justify-between min-h-px w-full">
          <p className="text-sm font-regular text-black leading-[18px] w-[500px]">
            {description}
          </p>
          <div className="flex gap-[12px] items-center">
            <ClockIcon size={20} />
            <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
              {duration}
            </p>
          </div>
        </div>
      </div>

      {/* Right column — skills + CTA cluster */}
      <div className="flex flex-col h-[200px] items-end justify-between shrink-0 w-[541px]">
        <div className="flex flex-col gap-[20px] items-start w-full">
          <p className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">
            {skillsLabel}
          </p>
          <div className="flex flex-wrap gap-[12px] items-start w-full">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-pistache border border-pistache rounded-[12.5px] px-4 py-1 text-sm font-regular text-black leading-[18px] whitespace-nowrap"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* CTA cluster — bottom-right, varies by state */}
        {state === 'default' && (
          <Button onClick={onStart} iconRight={<ArrowRightIcon />}>
            {startLabel}
          </Button>
        )}
        {state === 'continue' && (
          <Button onClick={onContinue} iconRight={<ArrowRightIcon />}>
            {continueLabel}
          </Button>
        )}
        {state === 'completed' && (
          <div className="flex gap-[24px] items-start justify-end">
            <Button
              variant="secondary"
              alt
              onClick={onReview}
              iconRight={<ShowIcon />}
            >
              {reviewLabel}
            </Button>
            <Button onClick={onRepeat} iconRight={<ArrowRightIcon />}>
              {repeatLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
