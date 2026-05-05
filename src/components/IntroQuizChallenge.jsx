/**
 * IntroQuizChallenge — Quiz / Challenge intro card (Figma node
 * 1932-12967, 2 variants).
 *
 * 519×390 rounded-10 card with a frost → lime diagonal gradient
 * backdrop, a centred 100px icon and a Montserrat Bold 18px caption
 * stacked 40px below. Used as a "Let's take a break…" lead-in before
 * a quiz or challenge.
 *
 *   type="quiz"      → `QuizIcon`      lightbulb glyph
 *   type="challenge" → `ChallengeIcon` graduation-cap glyph
 *
 * Static gradient (no animation) — matches Figma's still card
 * (143° frost→lime). For the moving sister-motion version, use
 * `QuizChallengeBackground` directly.
 *
 * Props:
 *   type        'quiz' | 'challenge'   default 'quiz'
 *   caption     string                 default "Let's take a break to test your knowledge"
 *   className   string
 */

import { QuizIcon, ChallengeIcon } from '../Icons'

export default function IntroQuizChallenge({
  type = 'quiz',
  caption = 'Let’s take a break to test your knowledge',
  className = '',
}) {
  const Icon = type === 'challenge' ? ChallengeIcon : QuizIcon
  return (
    <div
      className={`relative rounded-[10px] flex flex-col items-center justify-center ${className}`}
      style={{
        width: 519,
        height: 390,
        backgroundImage:
          'linear-gradient(143deg, #EBF5EB 0%, #97F881 100%)',
      }}
    >
      <div className="flex flex-col items-center gap-[40px]">
        <Icon size={100} color="#02271F" />
        <p
          className="text-ocean text-center"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 700,
            fontSize: 18,
            lineHeight: '21.9px',
            width: 235,
          }}
        >
          {caption}
        </p>
      </div>
    </div>
  )
}
