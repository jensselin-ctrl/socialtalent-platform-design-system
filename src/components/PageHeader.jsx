/**
 * PageHeader — Top-of-page header card
 *
 * Figma node 15183-10920 ("Header filter"). 1280px wide white rounded
 * card that crowns every main page. Composes a leading block (either
 * a 32px icon + title or a 90px `avatar` + title + subtitle + CTA)
 * with an optional right-side control slot and an optional full-width
 * bottom row for filters.
 *
 * Placement
 *   PageHeader cards live on main pages whose background is
 *   `bg-frost` (#EBF5EB) — the white card sits on top of the frost
 *   panel, and the option-blocks that follow further down the page
 *   share the same frost ground. Keep the page wrapper as
 *   `bg-frost` whenever `PageHeader` is used so contrast and
 *   radii read correctly.
 *
 * Instead of hard-coding the 11 Figma variants, the component exposes
 * four slot groups so any combination is reachable via composition:
 *
 *   Left column
 *     icon        — 32px glyph rendered next to the title
 *     avatar      — 90px avatar (my-progress variants). When supplied
 *                    it replaces the icon + title row with the
 *                    avatar + (title + subtitle + cta) layout.
 *     title       — 24px DemiBold heading
 *     subtitle    — 14px regular caption under the title (avatar
 *                    variants only; use `description` otherwise)
 *     description — 14px/16px Regular body text. Rendered with a
 *                    56px left inset so it aligns past the icon
 *                    column (matches Figma).
 *     cta         — small action button under the title (my-progress
 *                    variants only)
 *
 *   Right slot
 *     right       — arbitrary ReactNode. Anchored to the right edge
 *                    of the header. Use for `ViewByToggle`,
 *                    `FilterDropdown`, `SearchLearningBlock`, a CTA,
 *                    a `WeeklyGoalCard`, or stat-pill rows.
 *
 *   Bottom slot
 *     bottom      — full-width row below the main content. Typically
 *                    a `FilterBar` or `ContentFilter`. When supplied,
 *                    the header switches to a column layout with a
 *                    24px gap.
 *
 * Props
 *   icon         ReactNode
 *   avatar       ReactNode
 *   title        string
 *   subtitle     string
 *   description  string | ReactNode
 *   cta          ReactNode
 *   right        ReactNode
 *   bottom       ReactNode
 *   titleSize    "h3" | "h4" — Default "h3" (24/29.3).
 *                              Pass `"h4"` to drop the heading to
 *                              18px for denser layouts.
 *   className    string     — forwarded to the outer card
 */

export default function PageHeader({
  icon,
  avatar,
  title,
  subtitle,
  description,
  cta,
  right,
  bottom,
  titleSize = 'h3',
  className = '',
}) {
  const hasBottom = Boolean(bottom)

  const titleClass = titleSize === 'h4'
    ? 'text-h4 font-demibold text-black leading-[21.9px]'
    : 'text-h3 font-demibold text-black leading-[29.3px]'

  // Left block — either the avatar+text layout (my-progress) or the
  // icon + title column (everything else).
  const leftBlock = avatar ? (
    <div className="flex items-start gap-[20px] shrink-0">
      <div className="shrink-0">{avatar}</div>
      <div className="flex flex-col gap-[16px] items-start">
        <div className="flex flex-col gap-[4px] items-start">
          {title && (
            <h2 className={`${titleClass} max-w-[300px] whitespace-nowrap`}>
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-sm font-regular text-black-75 leading-[18px]">
              {subtitle}
            </p>
          )}
        </div>
        {cta}
      </div>
    </div>
  ) : (
    <div className="flex flex-col gap-[2px] items-start min-w-0 flex-1">
      {(icon || title) && (
        <div className="flex items-center gap-[24px]">
          {icon && <div className="shrink-0 size-[32px] flex items-center justify-center text-black">{icon}</div>}
          {title && (
            <h2 className={`${titleClass} whitespace-nowrap`}>{title}</h2>
          )}
        </div>
      )}
      {description && (
        <div className="flex items-center pl-[56px]">
          <p className="text-sm font-regular text-black leading-[18px]">
            {description}
          </p>
        </div>
      )}
    </div>
  )

  return (
    <section
      className={[
        'w-full max-w-[1280px] bg-white rounded-[20px] p-[24px]',
        hasBottom
          ? 'flex flex-col gap-[24px] items-start'
          : 'flex items-center justify-between gap-[24px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {hasBottom ? (
        <div className="flex items-center justify-between gap-[24px] w-full">
          {leftBlock}
          {right && <div className="shrink-0">{right}</div>}
        </div>
      ) : (
        <>
          {leftBlock}
          {right && <div className="shrink-0">{right}</div>}
        </>
      )}

      {bottom}
    </section>
  )
}
