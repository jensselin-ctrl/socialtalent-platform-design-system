/**
 * HomeBlock — 564px home-page content block (Figma "RolesBlock", node 15698-24647)
 *
 * A single dashboard widget shell covering the full Figma variant matrix:
 *   - colour:  "green" (frost → pear on hover)  |  "grey" (black-5 → black-10 on hover)
 *   - type:    "notification" | "interview" | "media" | "empty"
 *   - state:   default  |  hover (adds a View/Prepare CTA + Remove button; no prop —
 *              driven by CSS `group-hover:` so it's just native browser hover)
 *
 * Atomic composition:
 *   - `IconActionButton size="small"` with an `XIcon` + "Remove" tooltip is the
 *     remove affordance (Figma node 15952-27423). We don't reimplement it.
 *   - `ContentMetaRow size="compact"` fills the `meta` slot on media variants
 *     (Figma node 15729-2184).
 *   - `Button` (outlined ocean, small) is the View/Prepare CTA — reused, not
 *     rebuilt. Rendered as an inline `<button>` styled to match Figma's
 *     12px DemiBold emerald outlined pill (the design system's existing
 *     secondary/alt Button is ocean-bordered; this card uses emerald so we
 *     style inline to stay faithful without adding a new Button variant).
 *   - `CheckIcon` + `InterviewingIcon` from the icon library for leading glyphs.
 *
 * Props:
 *   type           "notification" | "interview" | "media" | "empty"   default: "notification"
 *   colour         "green" | "grey"                                    default: "green"
 *
 *   // Hover actions (shared across notification / interview / media)
 *   ctaLabel       string — "View" / "Prepare" / …; omit to hide CTA
 *   onCta          function
 *   onRemove       function — when supplied, the X icon-action is shown on hover
 *
 *   // notification
 *   icon           ReactNode — leading 20px glyph             default: <CheckIcon size={20} />
 *   title          string
 *   description    string
 *
 *   // interview
 *   name           string
 *   role           string
 *   meta           string[] | ReactNode — interview: array rendered with pipes.
 *                    media: pass a <ContentMetaRow size="compact" … /> element.
 *
 *   // media (video / activity)
 *   thumbnail      string — image URL
 *   thumbnailAlt   string
 *   thumbnailPosition  string — CSS object-position (face-aware crop)
 *
 *   // empty
 *   emptyIcon      ReactNode — default: <CheckIcon size={20} />
 *   emptyLabel     string    — default: "Text goes here"
 *
 *   className      string
 */

import IconActionButton from './IconActionButton'
import { CheckIcon, InterviewingIcon, XIcon } from '../Icons'

// Named group `group/block` on the outer card drives the CTA + Remove fade-in
// via `group-hover/block:opacity-100` (group-hover rules only fire on *descendants*,
// so the reveal is scoped correctly). The outer card's own bg change uses plain
// `hover:bg-*` because a group cannot group-hover itself. The nested
// IconActionButton still uses its own unnamed `group` internally, so its
// lime+tooltip hover only fires when the user hovers the icon specifically.
const COLOUR_TOKENS = {
  green: { base: 'bg-frost',   hover: 'hover:bg-pear' },
  grey:  { base: 'bg-black-5', hover: 'hover:bg-black-10' },
}

// Thin vertical pipe separator (14px tall, matching Figma)
const Pipe = ({ className = '' }) => (
  <div className={`w-px h-[14px] bg-black ${className}`} aria-hidden="true" />
)

// The emerald outlined "View" / "Prepare" CTA — matches Figma spec (12px DemiBold
// emerald text, emerald border, white bg, 4px radius, 16px/8px padding).
function InlineCta({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        shrink-0 bg-white border border-emerald rounded-[4px]
        px-[16px] py-[8px]
        text-xs-strong font-demibold text-emerald leading-[14px]
        hover:bg-pear transition-colors
      "
    >
      {label}
    </button>
  )
}

function InterviewMetaRow({ items }) {
  return (
    <div className="flex items-start gap-[8px]">
      {items.map((text, i) => (
        <div key={`${text}-${i}`} className="flex items-center gap-[8px]">
          {i > 0 && <Pipe />}
          <span className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
            {text}
          </span>
        </div>
      ))}
    </div>
  )
}

function HoverActions({ ctaLabel, onCta, onRemove, showRemove }) {
  const renderRemove = showRemove && onRemove
  if (!ctaLabel && !renderRemove) return null
  return (
    <div className="
      flex items-center gap-[16px] shrink-0
      opacity-0 group-hover/block:opacity-100
      transition-opacity
    ">
      {ctaLabel && <InlineCta label={ctaLabel} onClick={onCta} />}
      {renderRemove && (
        <IconActionButton
          size="small"
          icon={<XIcon size={12} />}
          label="Remove"
          onClick={onRemove}
        />
      )}
    </div>
  )
}

export default function HomeBlock({
  type = 'notification',
  colour = 'green',

  ctaLabel,
  onCta,
  onRemove,

  icon,
  title = '',
  description = '',

  name = '',
  role = '',
  meta,

  thumbnail,
  thumbnailAlt = '',
  thumbnailPosition = 'center',

  emptyIcon,
  emptyLabel = 'Text goes here',

  className = '',
}) {
  const tokens = COLOUR_TOKENS[colour] ?? COLOUR_TOKENS.green
  // `w-full max-w-[564px]` instead of a fixed 564 — fills the parent up to
  // the Figma 564px max. Matters inside a scrollable HiringBlock.List where
  // the scroll wrapper reserves 8px for the overlay Scrollbar; a fixed width
  // would overflow past that reservation and the card would overlap the bar.
  const base = `group/block w-full max-w-[564px] rounded-[10px] p-[20px] transition-colors ${tokens.base} ${tokens.hover}`

  // ── Empty ──────────────────────────────────────────────────────────
  if (type === 'empty') {
    const resolvedIcon = emptyIcon ?? <CheckIcon size={20} />
    return (
      <div className={`${base} flex flex-col items-center gap-[12px] ${className}`}>
        {resolvedIcon}
        <p className="text-sm-strong font-demibold text-black leading-[18px] text-center">
          {emptyLabel}
        </p>
      </div>
    )
  }

  // ── Notification ───────────────────────────────────────────────────
  if (type === 'notification') {
    const resolvedIcon = icon ?? <CheckIcon size={20} />
    return (
      <div className={`${base} flex items-center justify-between gap-[12px] ${className}`}>
        <div className="flex items-start gap-[12px] shrink-0 min-w-0">
          <span className="shrink-0 inline-flex size-[20px] items-center justify-center">
            {resolvedIcon}
          </span>
          <div className="flex flex-col gap-[4px] w-[328px]">
            <p className="text-sm-strong font-demibold text-black leading-[18px]">{title}</p>
            <p className="text-xs font-regular text-black leading-[14px]">{description}</p>
          </div>
        </div>
        <HoverActions ctaLabel={ctaLabel} onCta={onCta} onRemove={onRemove} showRemove />
      </div>
    )
  }

  // ── Interview ──────────────────────────────────────────────────────
  if (type === 'interview') {
    const metaItems = Array.isArray(meta) ? meta : []
    return (
      <div className={`${base} flex items-center justify-between gap-[12px] ${className}`}>
        <div className="flex items-start gap-[12px] shrink-0">
          <InterviewingIcon size={20} />
          <div className="flex flex-col gap-[8px] w-[328px]">
            <div className="flex flex-wrap items-start gap-[8px]">
              <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
                {name}
              </p>
              {role && (
                <>
                  <Pipe className="h-[18px]" />
                  <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
                    {role}
                  </p>
                </>
              )}
            </div>
            {metaItems.length > 0 && <InterviewMetaRow items={metaItems} />}
          </div>
        </div>
        <HoverActions ctaLabel={ctaLabel} onCta={onCta} onRemove={onRemove} />
      </div>
    )
  }

  // ── Media (video / activity) ───────────────────────────────────────
  if (type === 'media') {
    return (
      <div className={`${base} flex items-center justify-between gap-[12px] ${className}`}>
        <div className="flex items-center gap-[12px] shrink-0">
          {thumbnail && (
            <div className="size-[100px] h-[72px] w-[100px] rounded-[5px] overflow-hidden shrink-0">
              <img
                src={thumbnail}
                alt={thumbnailAlt}
                className="w-full h-full object-cover"
                style={{ objectPosition: thumbnailPosition }}
              />
            </div>
          )}
          <div className="flex flex-col h-[72px] items-start justify-between w-[320px]">
            <p className="text-sm-strong font-demibold text-black leading-[18px]">
              {title}
            </p>
            {meta}
          </div>
        </div>
        <HoverActions ctaLabel={ctaLabel} onCta={onCta} onRemove={onRemove} />
      </div>
    )
  }

  return null
}
