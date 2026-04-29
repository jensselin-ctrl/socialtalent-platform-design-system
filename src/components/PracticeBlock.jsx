import { AiPoweredIcon, ShowIcon } from '../Icons'
import Button from './Button'

/**
 * PracticeBlock — "Type of training" block (Figma node 6335-1054).
 *
 * Horizontal Practice-page card with three columns:
 *   1. 302×232 full-bleed hero image on the left (rounded by the card's
 *      `overflow-hidden` so the image follows the 20px corners).
 *   2. Centre column — 20px `AiPoweredIcon` + 18px DemiBold H4 title row,
 *      then a 14px Regular body (607×128). The body slot accepts a string
 *      (rendered as a single paragraph) or any ReactNode for multi-paragraph
 *      content matching Figma's "Lorem… It's time to put it all together…".
 *   3. Right column — emerald primary "View activities" `Button` with a
 *      trailing `ShowIcon` (the canonical `Button size="normal"` already
 *      matches the Figma 20/12 padding + 16px gap + 4px radius spec, so no
 *      inline button styling is needed).
 *
 * Atomic composition: every part is an existing primitive — `AiPoweredIcon`,
 * `ShowIcon`, `Button`. The shell itself is the only layout primitive.
 *
 * Usage:
 *   <PracticeBlock
 *     image={heroImg}
 *     title="Getting Aligned with the Hiring Team"
 *     description={<>
 *       <p>Turn feedback into winning decisions.</p>
 *       <p className="h-[18px]" />
 *       <p>It's time to put it all together. Learn how to sift through…</p>
 *     </>}
 *     onCta={openPractice}
 *   />
 */
export default function PracticeBlock({
  image,
  imageAlt = '',
  imagePosition = 'center',
  title = 'Getting Aligned with the Hiring Team',
  description = '',
  ctaLabel = 'View activities',
  onCta,
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-[20px] shadow-[0px_0px_10px_0px_rgba(29,29,27,0.13)] overflow-hidden flex gap-[40px] items-stretch pr-[40px] ${className}`.trim()}
    >
      {/* Hero image — 302×232 full-bleed */}
      <div className="w-[302px] h-[232px] shrink-0 relative">
        {image && (
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 size-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
        )}
      </div>

      {/* Centre + right cluster — title row pins to the top via
          `items-start` + `py-[24px]`; the CTA stays vertically centred
          in the row via `self-center` so it doesn't drift with title
          position regardless of how far the body text extends. */}
      <div className="flex gap-[60px] items-start py-[24px] flex-1">
        {/* Centre column — title row + body */}
        <div className="flex flex-col gap-[24px] items-start flex-1">
          {/* AI icon + H4 title */}
          <div className="flex gap-[12px] items-start w-full">
            <span className="shrink-0 inline-flex size-[20px] text-black">
              <AiPoweredIcon size={20} />
            </span>
            <p className="text-h4 font-demibold text-black leading-[21.9px]">
              {title}
            </p>
          </div>

          {/* Body — 14px Regular, 18px line-height */}
          <div className="text-sm font-regular text-black leading-[18px] w-[607px]">
            {typeof description === 'string'
              ? <p>{description}</p>
              : description}
          </div>
        </div>

        {/* Right CTA — vertically centred in the row */}
        <Button
          onClick={onCta}
          iconRight={<ShowIcon />}
          className="shrink-0 self-center"
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  )
}
