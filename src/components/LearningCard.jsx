/**
 * LearningCard — non-video learning surface for the Player page
 * (Figma node 1021-6902, 16 variants = 8 types × 2 sizes).
 *
 * Used when the active learning step is something other than a video:
 * a challenge, quiz, external link, PDF reader, learning-path completion
 * card, or AI-powered activity.
 *
 *   type:
 *     - 'challenge'           — frost→lime, "Pick up where you left off"
 *     - 'quiz'                — frost→lime, "Take the quiz"
 *     - 'external-link'       — frost→lime, document with "Open document"
 *     - 'pdf-reader'          — header strip + frost body "PDF reader in this window"
 *     - 'lp-complete'         — frost→lime, certificate + "Go to next learning path"
 *     - 'lp-complete-locked'  — frost→lime, certificate + locked next-LP date
 *     - 'ai-start'            — emerald→ocean, AI hex + "Start Activity"
 *     - 'ai-completed'        — emerald→ocean, AI hex + "Review last attempt" / "Continue learning"
 *
 *   size: 'normal' (954×536) | 'big' (1195×673)
 *         pdf-reader/normal is 954×539 in Figma — 3px shim absorbed by content
 *
 * Background uses `QuizChallengeBackground` (variant="quiz" or "ai") so the
 * gradient stays a sister motion to `FadeBackground` and the existing
 * quiz/challenge surfaces. Pass `animated={false}` to freeze the backdrop.
 */

import {
  ChallengeIcon,
  QuizIcon,
  DocumentIcon,
  CertificateIcon,
  AiPoweredIcon,
  ArrowRightIcon,
} from '../Icons'
import Button from './Button'
import QuizChallengeBackground from './QuizChallengeBackground'

const SIZE_PRESETS = {
  normal: { width: 954,  height: 536 },
  big:    { width: 1195, height: 673 },
}

// Topic shown on Challenge/Quiz cards (Montserrat to match Figma)
const DEFAULT_TOPIC = 'Managing & engaging with remote teams'

// Most non-AI/non-PDF variants share the same content padding
function contentInset(size) {
  return size === 'big'
    ? { top: 74, left: 84, right: 83, bottom: 74 }   // 11% / 7.03% / 6.95%
    : { top: 62, left: 63, right: 63, bottom: 62 }   // 11.57% / 6.6% / 11.57%
}

function CtaButton({ children, alt = false }) {
  return (
    <Button alt={alt} iconRight={<ArrowRightIcon />}>{children}</Button>
  )
}

function MarkAsDoneRow() {
  return (
    <div className="flex items-center gap-[12px]">
      <p className="text-h4 font-demibold text-ocean leading-[21.9px]">
        Mark as done
      </p>
      <span
        aria-hidden="true"
        className="size-[16px] rounded-[2px] border-2 border-ocean bg-white"
      />
    </div>
  )
}

function CenterIcon({ Icon, size, color }) {
  // 120×120 in normal, 135×135 in big (matches Figma inset ratio)
  const iconSize = size === 'big' ? 135 : 120
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <Icon size={iconSize} color={color} />
    </div>
  )
}

export default function LearningCard({
  type = 'challenge',
  size = 'normal',
  topic = DEFAULT_TOPIC,
  title,
  caption,
  lpName = 'Inclusivity in the Workplace',
  nextLpDate = '[x date]',
  animated = true,
  frame = 2,
  className = '',
  onCtaClick,
  onSecondaryCtaClick,
}) {
  const preset = SIZE_PRESETS[size] ?? SIZE_PRESETS.normal
  const { width: w, height: h } = preset
  const pad = contentInset(size)

  const isBig = size === 'big'
  const headingClass = isBig
    ? 'text-h2 font-demibold leading-[48px]'
    : 'text-h3 font-demibold leading-[29.3px]'
  const bodyClass = 'text-body font-regular leading-[20px]'
  const labelLargeClass = isBig
    ? 'text-h2 font-demibold leading-[48px]'
    : 'text-h3 font-demibold leading-[29.3px]'

  const isAi = type === 'ai-start' || type === 'ai-completed'
  const textColor = isAi ? 'text-white' : 'text-ocean'

  // PDF reader: same frost→lime backdrop as other variants, but with an
  // H4 title + Mark-as-done at the top edge and a centered "PDF reader
  // in this window" Montserrat label. A 176° near-vertical frost→lime
  // gradient overlay sits across the top ~13% to subtly lighten the
  // header band (matches Figma "Mask" layer).
  if (type === 'pdf-reader') {
    // Heights for normal (954×539) — top mask ~13.36% — and big
    // (1195×673) — top mask ~10.68%.
    const maskHeight = isBig ? 72 : 72
    const titleTop = isBig ? 25 : 25       // 3.71% / 4.64%
    const sideL = isBig ? 84 : 63
    const sideR = isBig ? 90 : 70
    const pdfH = isBig ? 1195 : 954
    const pdfHeight = isBig ? 674 : 539

    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ width: pdfH, height: pdfHeight }}
      >
        {/* Full-card animated frost→lime backdrop */}
        <QuizChallengeBackground
          variant="quiz"
          width={pdfH}
          height={pdfHeight}
          animated={animated}
          frame={frame}
          className="absolute inset-0"
        />

        {/* Top mask — near-vertical frost→lime that lightens the header band */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0"
          style={{
            height: maskHeight,
            backgroundImage:
              'linear-gradient(176deg, #EBF5EB 0%, #97F881 100%)',
          }}
        />

        {/* Title — H4 DemiBold ocean */}
        <p
          className="absolute text-h4 font-demibold text-ocean leading-[21.9px]"
          style={{ top: titleTop, left: sideL }}
        >
          {title ?? 'Supporting woman in the workplace'}
        </p>

        {/* Mark as done — top-right */}
        <div
          className="absolute"
          style={{ top: titleTop, right: sideR }}
        >
          <MarkAsDoneRow />
        </div>

        {/* "PDF reader in this window" — centered Montserrat Bold 20px */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p
            className="text-black"
            style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: 20,
              lineHeight: '24.4px',
            }}
          >
            PDF reader in this window
          </p>
        </div>
      </div>
    )
  }

  // ── Background variant + center icon mapping ──────────────────────
  const bgVariant = isAi ? 'ai' : 'quiz'
  const iconColor = isAi ? '#FFFFFF' : '#02271F'
  let CenterIconComp = ChallengeIcon
  if (type === 'quiz')                     CenterIconComp = QuizIcon
  else if (type === 'external-link')       CenterIconComp = DocumentIcon
  else if (type === 'lp-complete' ||
           type === 'lp-complete-locked')  CenterIconComp = CertificateIcon
  else if (isAi)                           CenterIconComp = AiPoweredIcon

  // ── Top-left content (heading + caption) per type ─────────────────
  let topContent = null
  let bottomLeft = null
  let bottomRight = null

  if (type === 'challenge') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Pick up where you left off'}
        </p>
        <p className={`${bodyClass} ${textColor}`}>
          {caption ?? 'Pass the challenge to complete the mission'}
        </p>
      </>
    )
    bottomLeft = (
      <>
        <p className={`${labelLargeClass} ${textColor}`}>Challenge</p>
        <p
          className={textColor}
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500, fontSize: 16, lineHeight: '19.5px' }}
        >
          {topic}
        </p>
      </>
    )
    bottomRight = <CtaButton>Take the challenge</CtaButton>
  } else if (type === 'quiz') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Take the quiz'}
        </p>
        <p className={`${bodyClass} ${textColor}`}>
          {caption ?? 'Let’s take a break to test your knowledge'}
        </p>
      </>
    )
    bottomLeft = (
      <>
        <p className={`${labelLargeClass} ${textColor}`}>Quiz</p>
        <p
          className={textColor}
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500, fontSize: 16, lineHeight: '19.5px' }}
        >
          {topic}
        </p>
      </>
    )
    bottomRight = <CtaButton>Take the quiz</CtaButton>
  } else if (type === 'external-link') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Supporting woman in the workplace'}
        </p>
        <p className={`${bodyClass} ${textColor}`}>{caption ?? 'Document'}</p>
      </>
    )
    bottomRight = (
      <div className="flex flex-col items-end gap-[27px]">
        <CtaButton>Open document</CtaButton>
        <MarkAsDoneRow />
      </div>
    )
  } else if (type === 'lp-complete') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Congratulations!'}
        </p>
        <div className={`${bodyClass} ${textColor}`}>
          <p>You’ve passed your final challenge, and completed your Learning Path:</p>
          <p>{lpName}</p>
        </div>
      </>
    )
    bottomRight = (
      <CtaButton>Go to the next learning path in your assigned program</CtaButton>
    )
  } else if (type === 'lp-complete-locked') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Congratulations!'}
        </p>
        <div className={`${bodyClass} ${textColor}`}>
          <p>You’ve passed your final challenge, and completed your Learning Path:</p>
          <p>{lpName}</p>
        </div>
      </>
    )
    bottomRight = (
      <p className={`${bodyClass} ${textColor} text-right`}>
        Your next Learning Path will be available on {nextLpDate}
      </p>
    )
  } else if (type === 'ai-start') {
    topContent = (
      <>
        <p className={`${headingClass} ${textColor}`}>
          {title ?? 'Let’s practice what you’ve learned,'}
        </p>
        <p className={`${headingClass} ${textColor}`}>
          {caption ?? 'it’ll take 10 minutes'}
        </p>
      </>
    )
    bottomRight = <CtaButton>Start Activity</CtaButton>
  } else if (type === 'ai-completed') {
    topContent = (
      <p className={`${headingClass} ${textColor}`}>
        {title ?? 'This activity is completed'}
      </p>
    )
    bottomRight = (
      <div className="flex items-center gap-[16px]">
        <Button
          variant="secondary"
          iconLeft={<ArrowRightIcon className="rotate-180" />}
          onClick={onSecondaryCtaClick}
        >
          Review last attempt
        </Button>
        <Button iconRight={<ArrowRightIcon />} onClick={onCtaClick}>
          Continue learning
        </Button>
      </div>
    )
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ width: w, height: h }}
    >
      {/* Animated gradient backdrop */}
      <QuizChallengeBackground
        variant={bgVariant}
        width={w}
        height={h}
        animated={animated}
        frame={frame}
        className="absolute inset-0"
      />

      {/* Center decorative icon */}
      <CenterIcon Icon={CenterIconComp} size={size} color={iconColor} />

      {/* Top-left heading block */}
      {topContent && (
        <div
          className="absolute flex flex-col gap-[4px] items-start"
          style={{ top: pad.top, left: pad.left, right: pad.right }}
        >
          {topContent}
        </div>
      )}

      {/* Bottom-left secondary label (challenge / quiz only) */}
      {bottomLeft && (
        <div
          className="absolute flex flex-col gap-[6px] items-start"
          style={{ bottom: pad.bottom, left: pad.left }}
        >
          {bottomLeft}
        </div>
      )}

      {/* Bottom-right CTA(s) */}
      {bottomRight && (
        <div
          className="absolute flex items-end justify-end"
          style={{ bottom: pad.bottom, right: pad.right }}
        >
          {bottomRight}
        </div>
      )}
    </div>
  )
}
