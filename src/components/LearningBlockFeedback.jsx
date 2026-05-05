/**
 * LearningBlockFeedback — Suggested learning row on the interview-feedback
 * page (Figma 15069-23207).
 *
 * 686×104 white rounded-10 card pairing a 100×72 thumbnail (face-zoom
 * presenter photo for video, Cara photo for activity), a 24px content-type
 * icon + 18px DemiBold black-75 label, a 14px Regular description (max
 * 320px column), and a 156px emerald CTA on the right.
 *
 * Two variants:
 *   variant="video"     → VideoIcon + "Play video" + raw `play-filled` glyph
 *                          tinted white-circle/emerald-triangle to match the
 *                          emerald CTA (same convention as `Trailer`).
 *   variant="activity"  → AiPoweredIcon + "Start activity" + ArrowRightIcon.
 *
 * Atomic composition: reuses `Button` (primary, normal) for the CTA with
 * `!justify-between !gap-0` overrides so the label/icon hug the 156px ends
 * per Figma. Image is plain `object-cover` — face-zoom is achieved by the
 * caller cropping a presenter portrait, matching the Figma thumbnail.
 */
import { VideoIcon, AiPoweredIcon, ArrowRightIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'
import Button from './Button'

// White circle + emerald triangle to match Figma's "Play filled + Union"
// two-tone on the emerald CTA (same pattern as Trailer.jsx).
function PlayInCircle({ size = 16 }) {
  return (
    <PlayFilledSvg
      width={size}
      height={size}
      aria-hidden="true"
      className="[&_circle]:fill-white [&_path]:fill-emerald shrink-0"
    />
  )
}

const VARIANT_CONFIG = {
  video: {
    Icon:        VideoIcon,
    label:       'Video',
    description: 'Learn how to avoid non-job-related questions and keep interviews focused on the role.',
    actionLabel: 'Play video',
    ActionIcon:  PlayInCircle,
  },
  activity: {
    Icon:        AiPoweredIcon,
    label:       'Activity',
    description: 'Practice how to identify potentially Illegal interview questions.',
    actionLabel: 'Start activity',
    ActionIcon:  ArrowRightIcon,
  },
}

export default function LearningBlockFeedback({
  variant = 'video',
  imageSrc,
  imageAlt = '',
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) {
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.video
  const { Icon, ActionIcon } = config

  const labelText  = title       ?? config.label
  const bodyText   = description ?? config.description
  const ctaLabel   = actionLabel ?? config.actionLabel

  return (
    <div
      className={`bg-white flex items-center justify-between p-[16px] rounded-[10px] w-[686px] ${className}`.trim()}
    >
      <div className="flex gap-[24px] items-start">
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-[100px] h-[72px] rounded-[5px] object-cover shrink-0"
          />
        )}

        <div className="flex flex-col gap-[8px] items-start w-[320px]">
          <div className="flex gap-[8px] items-center">
            <Icon size={24} />
            <p className="text-h4 font-demibold leading-[21.9px] text-black-75 whitespace-nowrap">
              {labelText}
            </p>
          </div>
          <p className="text-sm font-regular leading-[18px] text-black w-full">
            {bodyText}
          </p>
        </div>
      </div>

      <Button
        onClick={onAction}
        iconRight={<ActionIcon />}
        className="w-[156px] !justify-between !gap-0"
      >
        {ctaLabel}
      </Button>
    </div>
  )
}
