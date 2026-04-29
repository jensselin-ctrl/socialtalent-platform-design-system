/**
 * NewContentBlock — vertical "newest content" card
 * (Figma node 10298-5232 "NewContentBlock", 3 variants:
 *  Default / New tag / Co branding).
 *
 * 302px white card with a subtle 10px ambient shadow, used to
 * surface a single newest-released piece of content (typically on
 * the home / Cara chat surface). Layout, top to bottom:
 *
 *   1. 12px top padding
 *   2. `ContentMetaTitle` (Learning path / Mission / Course + meta)
 *   3. 12px gap
 *   4. 302×173 hero image — full-bleed within the card width.
 *      Optional overlays:
 *        - `newBadge` → 12px from top-left, 12px-padded forest
 *          `InfoBar` "New" with star icon (Figma uses 10px offsets
 *          but the screenshot shows a slightly more generous gap;
 *          we keep 10px to match the spec exactly)
 *        - `brand`   → bottom-left `PresentedByBadge` (Ericsson /
 *          Accenture / Avanade / Cloudnova / Equinix), 5px from the
 *          left edge, sits ~5px above the image's bottom edge
 *   5. 23px gap
 *   6. Title row — 18px DemiBold "Optimizing Sourcing Strategies"
 *      style heading, 261px-wide column (so it wraps the same way
 *      regardless of card width), right-aligned within the card so
 *      the title's left edge sits 20px from the card's left edge,
 *      matching the meta block above it
 *   7. 24px gap
 *   8. Emerald primary `Button` "Learn more" with trailing
 *      `ArrowRightIcon`, right-aligned with the title column's
 *      right edge.
 *   9. 24px bottom padding
 *
 * Three Figma variants reachable via flag props (no `variant`
 * enum — the overlays compose):
 *
 *   - Default      — `newBadge={false}` + `brand={null}`
 *   - New tag      — `newBadge={true}`
 *   - Co branding  — `brand="ericsson"` (or any
 *                    `PresentedByBadge` logo value)
 *
 * Atomic composition: reuses `ContentMetaTitle` (top meta),
 * `InfoBar type="new"` (overlay tag), `PresentedByBadge`
 * (co-brand overlay), and the canonical `Button` (Learn more
 * primary + `ArrowRightIcon`). No new SVG assets, no inline
 * primitives — every part of the card is an existing primitive.
 */

import { ArrowRightIcon } from '../Icons'
import Button from './Button'
import ContentMetaTitle from './ContentMetaTitle'
import InfoBar from './InfoBar'
import PresentedByBadge from './PresentedByBadge'

export default function NewContentBlock({
  // Top meta-title row — forwarded to ContentMetaTitle. Each prop
  // is optional so the consumer can mix any of the 9 meta variants
  // (3 types × {default count/points, beta, ai}).
  type = 'learning-path',
  duration = '1 hr 35 mins',
  count,
  points,
  badge = 'ai',

  // Hero image
  image,
  imageAlt = '',
  imagePosition = 'center',

  // Overlays
  newBadge = false,
  brand = null, // PresentedByBadge logo value

  // Body
  title = 'Optimizing Sourcing Strategies',

  // CTA
  ctaLabel = 'Learn more',
  onCta,

  width = 302,
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-[20px] overflow-hidden shadow-[0_0_10px_0_rgba(29,29,27,0.13)] flex flex-col gap-[23px] items-center pt-[12px] pb-[24px] ${className}`}
      style={{ width }}
    >
      {/* Top — meta title + hero image (with optional overlays) */}
      <div className="flex flex-col gap-[12px] items-center w-full">
        <ContentMetaTitle
          type={type}
          duration={duration}
          count={count}
          points={points}
          badge={badge}
        />

        {/* Hero — `relative` so the absolute overlay layers anchor
            to it. `overflow-hidden` keeps the optional ml-shifted
            badges clipped to the image bounds. */}
        <div
          className="relative overflow-hidden w-full"
          style={{ height: 173 }}
        >
          {image ? (
            <img
              src={image}
              alt={imageAlt}
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
          ) : (
            // Fallback so the layout still reads correctly in dev
            // without an asset bundled.
            <div className="absolute inset-0 bg-frost" />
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
        </div>
      </div>

      {/* Bottom — title + CTA, both right-aligned to the 261px column. */}
      <div className="flex flex-col gap-[24px] items-end">
        <p className="text-h4 font-demibold leading-[21.9px] text-black w-[261px]">
          {title}
        </p>
        <Button
          iconRight={<ArrowRightIcon size={16} />}
          onClick={onCta}
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  )
}
