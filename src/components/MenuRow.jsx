/**
 * MenuRow — Top navigation bar shell
 *
 * Figma node 17287-90446. The full 1280px-wide top nav strip that
 * sits above every page. Assembles a left branding area + primary
 * `NavBlock`, an optional centred `AskCara` AI pill, and a right-
 * hand secondary `NavBlock` (Admin / Me / Help).
 *
 * Three Figma variants are covered by composition rather than a
 * `variant` prop — the parent decides what goes into each slot:
 *
 *   • Default    — brand (StIcon) + primary + secondary
 *   • Ask Cara   — brand (StIcon) + primary, then `AskCara` pill
 *                   rendered between primary and secondary
 *   • Cobranding — custom branding (partner logo + caption) + primary
 *                   + secondary
 *
 * The logo + primary nav are grouped on the left; the right slot
 * hugs the opposite edge via `justify-between`. The AskCara pill,
 * when supplied, is rendered between the two — the row uses a
 * simple 3-group flex so the pill sits naturally between primary
 * and secondary without a hard centre anchor.
 *
 * Props
 *   brand       ReactNode     — left branding element. Default:
 *                                `<StIcon size={32} />` (matches the
 *                                Default + Ask Cara Figma variants).
 *                                Pass a custom element (e.g. a
 *                                partner logo + caption column) for
 *                                the Cobranding layout.
 *   primary     ReactNode     — required. The primary `NavBlock`
 *                                instance (icon rows, 40px gap).
 *   secondary   ReactNode     — optional secondary `NavBlock` (Admin
 *                                / Me / Help). Rendered on the right.
 *   center      ReactNode     — optional middle element (typically
 *                                `<AskCara />`). Sits between primary
 *                                and secondary.
 *   width       number|string — shell width. Default `1280` (px) —
 *                                the Figma spec. Pass a string like
 *                                `'100%'` or a different px value to
 *                                override.
 *   className   string        — forwarded to the outer wrapper.
 *
 * Usage
 *   // Default
 *   <MenuRow
 *     primary={<NavBlock items={primaryItems} />}
 *     secondary={<NavBlock variant="secondary" items={secondaryItems} />}
 *   />
 *
 *   // With Ask Cara
 *   <MenuRow
 *     primary={<NavBlock items={primaryItems} />}
 *     center={<AskCara src={caraImg} onClick={openChat} />}
 *     secondary={<NavBlock variant="secondary" items={secondaryItems} />}
 *   />
 *
 *   // Co-branded
 *   <MenuRow
 *     brand={
 *       <div className="flex flex-col">
 *         <EricssonLogo className="h-10 w-auto" />
 *         <span className="text-xxs font-medium">On the SocialTalent platform</span>
 *       </div>
 *     }
 *     primary={<NavBlock items={primaryItems} />}
 *     secondary={<NavBlock variant="secondary" items={secondaryItems} />}
 *   />
 */

import { StIcon } from '../Icons'

export default function MenuRow({
  brand,
  primary,
  secondary,
  center,
  width = 1280,
  className = '',
  ariaLabel = 'Main navigation',
}) {
  // Icon's inline `color: currentColor` overrides any direct
  // `text-*` class, so propagate the leaf colour through a parent
  // wrapper. `flex` (not `inline-flex`) avoids inline baseline
  // padding so the wrapper is exactly 32×32, matching Figma.
  const resolvedBrand = brand ?? (
    <div className="text-leaf flex size-[32px]"><StIcon size={32} /></div>
  )
  const widthStyle = typeof width === 'number' ? `${width}px` : width

  return (
    <header
      aria-label={ariaLabel}
      className={[
        // Figma spec (node 17287-90446): Default variant aligns the
        // three slots to the baseline (`items-end`) so the 32px ST
        // icon bottom-aligns with the 34px NavBlock items.
        'flex items-end justify-between',
        className,
      ].filter(Boolean).join(' ')}
      style={{ width: widthStyle }}
    >
      {/* Left: brand + primary nav, 40px gap to match Figma spec.
          `items-end` baselines the ST icon with the NavBlock. */}
      <div className="flex items-end gap-[40px] shrink-0">
        <div className="shrink-0">{resolvedBrand}</div>
        {primary}
      </div>

      {/* Middle: optional AskCara (or any element). Only renders
          when supplied — keeps `justify-between` pushing primary
          and secondary to the outer edges in the default layout. */}
      {center && <div className="shrink-0">{center}</div>}

      {/* Right: secondary nav (Admin / Me / Help). */}
      {secondary && <div className="shrink-0">{secondary}</div>}
    </header>
  )
}
