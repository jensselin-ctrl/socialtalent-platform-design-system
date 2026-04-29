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
import RoundFilledButton from './RoundFilledButton'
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
  // Optional 14px Regular description paragraph below the title.
  // When supplied, the bottom of the card becomes title + description
  // (matches Figma node 1728-1947 — the Learn/Explore "Newest content"
  // play card). When omitted, the bottom is title + Learn-more CTA
  // (matches Figma 10298-5232, the original home-page card).
  description,

  // CTA — pass `ctaLabel={null}` to hide the Learn more button (e.g.
  // when the card is itself the play-target via `playOverlay`).
  ctaLabel = 'Learn more',
  onCta,

  // Optional 40px lime Play overlay anchored to the image's bottom-right
  // corner. Used by the Learn/Explore play-card variant. Click handler
  // falls back to `onCta` so consumers don't have to pass two callbacks
  // when the card is play-only.
  playOverlay = false,
  onPlay,

  width = 302,
  className = '',
}) {
  const showCta = ctaLabel != null && !playOverlay
  return (
    <div
      className={`bg-white rounded-[20px] overflow-hidden flex flex-col gap-[23px] items-center pt-[12px] pb-[24px] ${className}`}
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

          {/* 40px lime Play overlay — Learn/Explore play-card variant.
              Anchored to the image's bottom-right. Reuses the canonical
              `RoundFilledButton type="play"` so the lime/ocean two-tone
              theming + hover swap come for free. */}
          {playOverlay && (
            <div className="absolute bottom-[20px] right-[20px]">
              <RoundFilledButton
                type="play"
                size={40}
                onClick={onPlay ?? onCta}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom — title (+ optional description) + optional CTA. The
          stack is right-aligned via `items-end` so the title column's
          right edge lines up with the meta block above (when no
          description) or simply hugs the 261px content column (with
          description). `flex-1` lets the section absorb extra height
          when the card is stretched to a row height (e.g. inside an
          `items-stretch` carousel row), so a row of cards with
          mixed-length descriptions equalises height without
          stretching the title text or shifting the image. */}
      <div className="flex flex-col gap-[24px] items-end flex-1">
        <div className="flex flex-col gap-[7px] items-start w-[261px]">
          <p className="text-h4 font-demibold leading-[21.9px] text-black w-[204px]">
            {title}
          </p>
          {description && (
            <p className="text-sm font-regular leading-[18px] text-black w-full">
              {description}
            </p>
          )}
        </div>
        {showCta && (
          <Button
            iconRight={<ArrowRightIcon size={16} />}
            onClick={onCta}
          >
            {ctaLabel}
          </Button>
        )}
      </div>
    </div>
  )
}
