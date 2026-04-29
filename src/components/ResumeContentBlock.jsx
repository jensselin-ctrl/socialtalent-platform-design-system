import { ClockIcon } from '../Icons'
import RoundFilledButton from './RoundFilledButton'
import InfoBar from './InfoBar'
import PresentedByBadge from './PresentedByBadge'

/**
 * ResumeContentBlock — 302px "Resume learning" / in-progress course card
 * (Figma node 1727-1139 "MoreContentBlocks_ResumeLearning", 3 variants:
 * Default / Co branding / New).
 *
 * Sibling of `NewContentBlock`:
 *   NewContentBlock        — newest-content card (image + meta-title +
 *                              H4 title + optional 14px description +
 *                              optional Learn more CTA / play overlay)
 *   ResumeContentBlock     — in-progress course card (image with top-only
 *                              rounded corners + 7.675px progress bar
 *                              flush under the image + eyebrow + 12px
 *                              DemiBold course title + 14px description +
 *                              clock + "X:XX / X:XX" time row)
 *
 * Layout, top to bottom:
 *
 *   1. 302×173 hero image — only the top corners are rounded
 *      (`rounded-t-[20px]`) because the progress bar sits flush under
 *      the image; the card's bottom corners come from the outer shell.
 *      Optional overlays:
 *        - `newBadge`   → 10/10 forest `InfoBar` "New"
 *        - `brand`      → bottom-left `PresentedByBadge`
 *        - `playOverlay`→ 40px lime Play `RoundFilledButton`,
 *                          bottom-right (~6px from each edge)
 *   2. Progress bar — full 302px wide, 7.675px tall pastel track with
 *      primary-green (`leaf` token, #00A75D) fill. Only the fill's
 *      trailing edge is rounded (`rounded-r-[5px]`) so the bar reads
 *      as a percentage indicator, not a self-contained pill.
 *   3. Body — `pb-[16px]`, 23px gap between the title block and the
 *      time row:
 *        a. Eyebrow ("3 / 8 in Mission title") — 12px DemiBold black-75
 *        b. Course title — 12px DemiBold black, wraps to ≤ 2 lines
 *        c. Description — 14px Regular black, wraps to ≤ 3 lines
 *           (caller handles truncation; component wraps freely)
 *        d. Time row — 16px `ClockIcon` + 12px DemiBold "X:XX / X:XX"
 *
 * Atomic composition: every visible part is an existing primitive —
 * `RoundFilledButton type="play"` (image play overlay), `InfoBar`,
 * `PresentedByBadge`, `ClockIcon`. The progress bar is inlined as a
 * tiny `<div>` pair instead of reusing `ProgressBar` because the
 * Figma geometry diverges (7.675px tall vs 10px, square left edge,
 * leaf vs emerald fill) — this is a content-card decoration, not a
 * status indicator.
 */
export default function ResumeContentBlock({
  // Image + overlays
  image,
  imageAlt = '',
  imagePosition = 'center',
  newBadge = false,
  brand = null,
  playOverlay = true, // most "resume" cards open a player
  onPlay,

  // Progress (0–100). Defaults match Figma's 3/8 progress (~37.5 %)
  // mapped against the 208.655px / 302px ratio shown in the spec.
  progress = 69,

  // Body copy
  eyebrow = '3 / 8 in Mission title',
  title = "Course title - this could run into two lines, but shouldn't be more",
  description = 'Course title - this could run into tree lines, After that the text is going to be cut off by tree little dots ...',
  time = '5:38 / 8:52',

  width = 302,
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, progress))

  return (
    <div
      className={`bg-white rounded-[20px] overflow-hidden flex flex-col gap-[8px] items-center pb-[16px] ${className}`}
      style={{ width }}
    >
      {/* Image + progress strip — both span the card's full 302px so
          the progress bar's left edge meets the image's left edge
          without a seam. */}
      <div className="flex flex-col items-start w-full">
        <div className="relative w-full" style={{ height: 173 }}>
          {image ? (
            <img
              src={image}
              alt={imageAlt}
              className="absolute inset-0 size-full object-cover rounded-t-[20px]"
              style={{ objectPosition: imagePosition }}
            />
          ) : (
            <div className="absolute inset-0 bg-frost rounded-t-[20px]" />
          )}

          {newBadge && (
            <div className="absolute top-[10px] left-[10px]">
              <InfoBar type="new" />
            </div>
          )}

          {brand && (
            <div className="absolute bottom-[5px] left-[5px]">
              <PresentedByBadge logo={brand} />
            </div>
          )}

          {playOverlay && (
            <div className="absolute bottom-[20px] right-[20px]">
              <RoundFilledButton type="play" size={40} onClick={onPlay} />
            </div>
          )}
        </div>

        {/* Progress strip — pastel track + leaf fill. 7.675 px tall
            per Figma. The fill's `rounded-r-[5px]` keeps the trailing
            edge soft while the leading edge sits flush against the
            card's left wall. */}
        <div
          className="relative w-full bg-pastel"
          style={{ height: 7.675 }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped}
        >
          <div
            className="absolute inset-y-0 left-0 bg-leaf rounded-r-[5px]"
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>

      {/* Body — 23px gap between the title block and the time row,
          per Figma. Inner column hugs the 262px text width. */}
      <div className="flex flex-col gap-[23px] items-start w-[262.465px]">
        <div className="flex flex-col gap-[6px] items-start">
          <div className="flex flex-col gap-[4px] items-start">
            <p className="text-xs-strong font-demibold leading-[14px] text-black-75 whitespace-nowrap">
              {eyebrow}
            </p>
            <p className="text-xs-strong font-demibold leading-[14px] text-black w-full">
              {title}
            </p>
          </div>
          <p className="text-sm font-regular leading-[18px] text-black w-full">
            {description}
          </p>
        </div>

        <div className="flex items-center gap-[10px]">
          <span className="shrink-0 inline-flex size-[16px] text-black">
            <ClockIcon size={16} />
          </span>
          <p className="text-xs-strong font-demibold leading-[14px] text-black whitespace-nowrap">
            {time}
          </p>
        </div>
      </div>
    </div>
  )
}
