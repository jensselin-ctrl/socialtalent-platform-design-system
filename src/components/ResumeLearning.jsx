/**
 * ResumeLearning — home-page / Learn-Explore learning card.
 *   Figma 15718-2127 (`size="home"` — 564×317, default)
 *   Figma 16474-10414 (`size="learn"` — 596×335)
 * Drives the "Resume your learning" / "Start learning" /
 * "Quiz" / "Challenge" / "Activity" / "Next LP locked" / "completed" surfaces.
 *
 * Six Figma variants covered by two shape families:
 *
 *   Hero family (`start`, `continue`)
 *     Full-bleed image + overlay gradient + text + emerald CTA with play icon.
 *     `start` asks the learner to begin; `continue` shows "3/4 in Job
 *     Advertising" progress over the current course title.
 *
 *   Gradient family (`quiz`, `challenge`, `activity`, `locked`)
 *     Green pear→lime gradient panel with a centred 60px glyph + text block
 *     at top-left. `activity` inverts to the dark emerald→ocean gradient
 *     with white text. `locked` replaces the CTA with an "Available on …"
 *     date, matching Figma's "Next LP locked" variant.
 *
 * Atomic composition — reuses `PlayFilledIcon`, `ArrowRightIcon`, and the
 * icon library glyphs (`QuizIcon`, `AchievementIcon`, `LockIcon`,
 * `FaceHappyIcon`) instead of shipping bespoke SVGs. The centre glyph is a
 * `centerSlot` so product code can drop in a presenter photo (the Figma
 * Activity variant uses a round portrait of Cara) or any custom content.
 *
 * Props:
 *   variant    "start" | "continue" | "quiz" | "challenge" | "activity" | "locked" | "completed"
 *              default: "start"
 *
 *   size       "home" (564×317, default) | "learn" (596×335)
 *
 *   // Hero variants
 *   image         string         — background image URL (start / continue)
 *   imageAlt      string
 *
 *   // Text block
 *   eyebrow       string         — small top line (e.g. "Quiz", "3/4 in Job Advertising")
 *   title         string         — DemiBold headline (16/20)
 *   description   string|ReactNode — body paragraph (activity only by default)
 *
 *   // CTA (hidden when ctaLabel is omitted OR variant="locked")
 *   ctaLabel      string
 *   onCta         function
 *   ctaIcon       ReactNode      — overrides the default Play (hero) / Arrow (panel) icon
 *
 *   // Locked state
 *   availabilityLabel string     — e.g. "Available on 27th of May 2024"
 *
 *   // Panel variants — centre glyph
 *   centerSlot    ReactNode      — default based on variant (quiz/challenge/locked/activity)
 *
 *   className     string
 */

import { ArrowRightIcon, QuizIcon, AchievementIcon, LockIcon, FaceHappyIcon, CertificateIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'

// Hero CTA play icon — white circle + emerald triangle on rest, leaf triangle
// on hover (the CTA button itself goes emerald → leaf, and the triangle
// follows so it always matches the pill background). We bypass the library's
// `PlayFilledIcon` (`wrapFixed`) because we need two-tone theming per Figma
// node 15755 / 15604: circle = white, path = emerald / leaf. Same raw-SVG
// pattern `RoundFilledButton` uses for its pause/play/rec icons.
function PlayCtaIcon() {
  return (
    <PlayFilledSvg
      width={12}
      height={12}
      className="
        [&_circle]:fill-white [&_path]:fill-emerald
        group-hover:[&_path]:fill-leaf transition-colors
      "
      aria-hidden="true"
    />
  )
}

// Per Figma: 150.15° linear gradients. `frost` → `lime` for the green panel
// family, `emerald` → `ocean` for the darker Activity variant. Written with
// arbitrary CSS because Tailwind's built-in gradients use a different angle
// convention and we want to match the exact Figma spec (150°, not the
// default 135° of our gradient-N tokens).
const PANEL_BG = {
  green: 'bg-[linear-gradient(150.15deg,_#EBF5EB_0%,_#97F881_100%)]',
  dark:  'bg-[linear-gradient(150.15deg,_#147D5C_0%,_#02271F_100%)]',
}

// Hero overlay — dark on the left, transparent on the right. Same angle &
// stops as the Figma "Rectangle" mask.
const HERO_OVERLAY = 'bg-[linear-gradient(119.4deg,_rgba(29,29,27,0.8)_0%,_rgba(217,217,217,0)_85.5%)]'

const DEFAULT_CENTER = {
  quiz:      <QuizIcon size={60} />,
  challenge: <AchievementIcon size={60} />,
  locked:    <LockIcon size={60} />,
  activity:  <FaceHappyIcon size={60} color="#FFFFFF" />,
  completed: <CertificateIcon size={60} />,
}

// Emerald pill CTA (12px DemiBold white on emerald, 5px radius). Hero uses a
// trailing Play icon; gradient panels use ArrowRight. Both match Figma's CTA
// atom (node 15755 / 15940 / 16059 / 15604).
function ResumeCta({ label, onClick, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group shrink-0 inline-flex items-center justify-center gap-[12px]
        bg-emerald rounded-[5px] px-[16px] py-[8px]
        text-xs-strong font-demibold text-white leading-[14px] whitespace-nowrap
        hover:bg-leaf transition-colors
      "
    >
      {label}
      <span className="shrink-0 inline-flex size-[12px] items-center justify-center">
        {icon}
      </span>
    </button>
  )
}

export default function ResumeLearning({
  variant = 'start',
  size = 'home',

  image,
  imageAlt = '',

  eyebrow,
  title,
  description,

  ctaLabel,
  onCta,
  ctaIcon,

  availabilityLabel,

  centerSlot,

  className = '',
}) {
  const isHero   = variant === 'start' || variant === 'continue'
  const isLocked = variant === 'locked'
  const isActivity = variant === 'activity'
  const isCompleted = variant === 'completed'

  // Shared outer frame. Two presets:
  //   `home`  — 564×317 (Figma node 15718-2127, home-page card)
  //   `learn` — 596×335 (Figma node 16474-10414, Learn/Explore card)
  // `overflow-hidden` clips the hero image + gradient layers to the radius.
  const frameSize = size === 'learn' ? 'w-[596px] h-[335px]' : 'w-[564px] h-[317px]'
  const frame = `relative ${frameSize} rounded-[5px] overflow-hidden ${className}`

  // ── Hero (start / continue) ──────────────────────────────────────
  if (isHero) {
    const resolvedEyebrow = eyebrow ?? (variant === 'continue' ? '3/4 in Job Advertising' : 'Are you ready to start learning?')
    const resolvedTitle   = title ?? (variant === 'continue' ? 'Pitching the Talent' : 'Marissa let\u2019s go!')
    const resolvedCta     = ctaLabel ?? (variant === 'continue' ? 'Continue learning' : 'Start learning')
    const resolvedIcon    = ctaIcon ?? <PlayCtaIcon />

    return (
      <div className={frame}>
        {image && (
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className={`absolute inset-0 ${HERO_OVERLAY}`} aria-hidden="true" />
        <div className="absolute inset-0 p-[40px] flex flex-col items-end justify-between">
          <div className="flex flex-col items-start text-white w-full">
            <p className="text-xs font-regular leading-[14px] w-[180px]">{resolvedEyebrow}</p>
            <p className="text-accent font-demibold leading-[20px] w-[180px]">{resolvedTitle}</p>
          </div>
          <ResumeCta label={resolvedCta} onClick={onCta} icon={resolvedIcon} />
        </div>
      </div>
    )
  }

  // ── Gradient panels (quiz / challenge / activity / locked) ───────
  const bg = isActivity ? PANEL_BG.dark : PANEL_BG.green
  const textColor = isActivity ? 'text-white' : 'text-black'
  const resolvedCenter = centerSlot ?? DEFAULT_CENTER[variant]
  const resolvedIcon = ctaIcon ?? <ArrowRightIcon size={12} className="rotate-0" />

  // Activity / completed defaults: 16px DemiBold hero line + 12px Regular description.
  // Quiz/Challenge/Locked defaults: 12px Regular eyebrow + 16px DemiBold title.
  const isHeroLayout = isActivity || isCompleted

  const defaultEyebrow =
    variant === 'quiz' ? 'Quiz' :
    variant === 'challenge' ? 'Challenge' :
    variant === 'locked' ? 'Next learning path in your program' :
    isActivity ? 'Ready to put your learning into action?' :
    isCompleted ? 'Congratulations!' :
    ''
  const defaultTitle =
    (variant === 'quiz' || variant === 'challenge' || variant === 'locked')
      ? 'Shortlist with success'
      : ''

  const resolvedEyebrow = eyebrow ?? defaultEyebrow
  const resolvedTitle   = title ?? defaultTitle

  const resolvedCta =
    ctaLabel ??
    (variant === 'quiz' ? 'Start quiz' :
     variant === 'challenge' ? 'Start challenge' :
     isActivity ? 'Start activity' :
     isCompleted ? 'Explore more content' :
     null)

  return (
    <div className={`${frame} ${bg}`}>
      {/* Centre glyph — 60px, vertically & horizontally centred */}
      {resolvedCenter && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[60px] flex items-center justify-center">
          {resolvedCenter}
        </div>
      )}

      <div className={`absolute inset-0 p-[40px] flex flex-col items-end justify-between ${textColor}`}>
        <div className="flex flex-col items-start w-full">
          {isHeroLayout ? (
            <>
              {resolvedEyebrow && (
                <p className="text-accent font-demibold leading-[20px] w-full">{resolvedEyebrow}</p>
              )}
              {description && (
                <div className="text-xs font-regular leading-[14px] w-full">{description}</div>
              )}
            </>
          ) : (
            <>
              {resolvedEyebrow && (
                <p className="text-xs font-regular leading-[14px] w-full">{resolvedEyebrow}</p>
              )}
              {resolvedTitle && (
                <p className="text-accent font-demibold leading-[20px] w-full">{resolvedTitle}</p>
              )}
            </>
          )}
        </div>

        {isLocked ? (
          <p className="text-accent font-demibold leading-[20px] whitespace-nowrap">
            {availabilityLabel ?? 'Available on 27th of May 2024'}
          </p>
        ) : resolvedCta ? (
          <ResumeCta label={resolvedCta} onClick={onCta} icon={resolvedIcon} />
        ) : null}
      </div>
    </div>
  )
}
