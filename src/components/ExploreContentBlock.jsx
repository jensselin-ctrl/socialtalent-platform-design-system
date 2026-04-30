/**
 * ExploreContentBlock — 1280 px Explore content card (Figma frame
 * 16479-28855 "Explore blocks 2.0", 14 variants =
 *   contentType (`lp` | `mission` | `course`) ×
 *   open       (`false` | `true`)               ×
 *   coBranding (`false` | `true`)               (+ "LP long title" sub-set)
 * ).
 *
 * Card layout (left → right):
 *   1. 329×189 presenter window (16 px rounded image)
 *   2. flex-1 content body — meta row + title + description with [More]/[Less] toggle
 *      + presenters row (multi-circle stack for LP/Mission, single named circle for Course)
 *   3. 60 px gap → right-side `ExploreBlock` (View CTA + 1–2 progress circles + dots
 *      for Mission/Course)
 *
 * Co-branding swaps the AI activities tail of the meta row for a leading
 * `PresentedByBadge` + 15 px hairline divider — it never adds a separate
 * row, the badge sits inline with the rest of the meta strip.
 *
 * Atomic composition (no new icons / SVGs):
 *   - `ContentMetaRow`     — top meta strip (LP/Mission/Course shape + AI activities)
 *   - `PresentedByBadge`   — leading partner badge (cobranding only)
 *   - `PresenterImageCircle` — 32 px speaker photos (LP/Mission stack + Course single)
 *   - `ExploreBlock`       — right-side View CTA + progress circles + DotsMenu
 *
 * Description toggle is a controlled / uncontrolled boolean (`open`,
 * `defaultOpen`, `onOpenChange`). When closed the description is
 * `line-clamp-3` and a "[More]" link sits below the clamped text;
 * when open the full description is rendered with an inline " [Less]"
 * link at the end. Pixel-perfect inline truncation isn't trivial in
 * pure CSS — separating "[More]" onto a follow-on line keeps the
 * implementation self-contained without measuring layout in JS.
 */

import { useCallback, useState } from 'react'
import ContentMetaRow from './ContentMetaRow'
import PresentedByBadge from './PresentedByBadge'
import PresenterImageCircle from './PresenterImageCircle'
import ExploreBlock from './ExploreBlock'

const META_ROW_TYPE = {
  lp: 'learning-path',
  mission: 'mission',
  course: 'course',
}

export default function ExploreContentBlock({
  // Identity
  contentType = 'lp',

  // Image (presenter window)
  image,
  imageAlt = '',
  imagePosition = 'center',

  // Meta row
  duration,
  count,                  // missions for LP / courses for Mission
  points,                 // mission/course only
  activities,             // AI activities trail (omit for none)

  // Co-branding (replaces the AI activities tail with a leading partner badge)
  brand = null,           // PresentedByBadge logo value, e.g. 'ericsson'

  // Body
  title,
  description,

  // Description open/closed toggle (controlled or uncontrolled)
  open: openProp,
  defaultOpen = false,
  onOpenChange,

  // Presenters
  //   LP / Mission → array of `{ src, alt }` photos + optional `totalPresenters`
  //                  for the trailing "+ N more" label
  //   Course       → single `{ name, src?, alt? }` named presenter
  presenters = [],
  totalPresenters,
  presenter,

  // Right action block (ExploreBlock)
  onView,
  onMenuSelect,
  missionMenuOptions,
  courseMenuOptions,
  ctaLabel,

  // Progress (forwarded to ExploreBlock)
  timeProgress = 0,
  timeLabel,
  subProgress = 0,
  subCurrent = 0,
  subTotal = 5,
  subLabel,

  className = '',
}) {
  const [openState, setOpenState] = useState(defaultOpen)
  const open = openProp !== undefined ? openProp : openState

  const toggle = useCallback(() => {
    const next = !open
    if (openProp === undefined) setOpenState(next)
    onOpenChange?.(next)
  }, [open, openProp, onOpenChange])

  // Mission / Course render a DotsMenu in the right-action block, so the
  // card's right padding shrinks to 4 px (matching Figma) — gives the
  // dots breathing room without spilling past the card edge.
  const hasDotsMenu = contentType === 'mission' || contentType === 'course'
  const cardPadding = hasDotsMenu
    ? 'pl-[24px] pr-[4px] py-[24px]'
    : 'p-[24px]'

  // Cobranding hides the AI activities trail on the meta row.
  const metaBadge = brand ? 'none' : (activities != null ? 'ai' : 'none')

  return (
    <div
      className={`bg-white rounded-[20px] w-[1280px] flex items-start gap-[60px] ${cardPadding} ${className}`}
    >
      {/* Left + middle: presenter image + content body */}
      <div className="flex-1 min-w-0 flex items-start gap-[40px]">
        {/* Presenter window — 329×189, 16 px corners, cover-cropped */}
        <div className="w-[329px] h-[189px] shrink-0 rounded-[16px] overflow-hidden">
          {image && (
            <img
              src={image}
              alt={imageAlt}
              className="size-full object-cover"
              style={{ objectPosition: imagePosition }}
            />
          )}
        </div>

        {/* Content body */}
        <div className="flex-1 min-w-0 flex flex-col gap-[24px]">
          {/* Meta row */}
          <div className="flex items-center gap-[9px] flex-wrap">
            {brand && (
              <>
                <PresentedByBadge logo={brand} />
                <div className="w-px h-[15px] bg-black" />
              </>
            )}
            <ContentMetaRow
              type={META_ROW_TYPE[contentType]}
              duration={duration}
              count={count}
              points={points}
              badge={metaBadge}
              activities={activities}
            />
          </div>

          {/* Title + description + presenters */}
          <div className="flex flex-col gap-[20px] w-full">
            <div className="flex flex-col gap-[4px] w-full text-black">
              <h3 className="text-h4 font-demibold leading-[21.9px]">{title}</h3>

              {open ? (
                <p className="text-sm font-regular leading-[18px]">
                  {description}{' '}
                  <button
                    type="button"
                    onClick={toggle}
                    className="text-link underline-offset-2 hover:underline"
                  >
                    [Less]
                  </button>
                </p>
              ) : (
                <>
                  <p className="text-sm font-regular leading-[18px] line-clamp-3">
                    {description}
                  </p>
                  <button
                    type="button"
                    onClick={toggle}
                    className="self-start text-sm font-regular leading-[18px] text-link underline-offset-2 hover:underline"
                  >
                    [More]
                  </button>
                </>
              )}
            </div>

            {/* Presenters */}
            {contentType === 'course' ? (
              presenter && (
                <div className="flex items-center gap-[12px]">
                  <p className="text-sm leading-[18px] text-black">
                    <span className="font-demibold">Presenter: </span>
                    <span className="font-regular">{presenter.name}</span>
                  </p>
                  {presenter.src && (
                    <PresenterImageCircle
                      size="small"
                      src={presenter.src}
                      alt={presenter.alt ?? presenter.name}
                    />
                  )}
                </div>
              )
            ) : (
              presenters.length > 0 && (
                <div className="flex items-center gap-[12px]">
                  <p className="text-sm-strong font-demibold leading-[18px] text-black">
                    Presenters include
                  </p>
                  <div className="flex items-start pr-[6px]">
                    {presenters.map((p, i) => (
                      <PresenterImageCircle
                        key={i}
                        size="small"
                        src={p.src}
                        alt={p.alt}
                        className="-mr-[6px]"
                      />
                    ))}
                  </div>
                  {(totalPresenters ?? presenters.length) > presenters.length && (
                    <p className="text-sm-strong font-demibold leading-[18px] text-black">
                      + {(totalPresenters ?? presenters.length) - presenters.length} more
                    </p>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Right: ExploreBlock — top-aligned (via the outer `items-start`)
          so the 189 px action column stays glued to the image top regardless
          of card height. Centring on the full card height (e.g. with
          `self-stretch` + `items-center`) drops the cluster below the image
          mid-line as the description expands; top-alignment keeps the View
          CTA + circles in the same y-position the user already saw on the
          closed card. */}
      <div className="shrink-0">
        <ExploreBlock
          contentType={contentType}
          variation="default"
          ctaLabel={ctaLabel}
          onView={onView}
          onMenuSelect={onMenuSelect}
          missionMenuOptions={missionMenuOptions}
          courseMenuOptions={courseMenuOptions}
          timeProgress={timeProgress}
          timeLabel={timeLabel}
          subProgress={subProgress}
          subCurrent={subCurrent}
          subTotal={subTotal}
          subLabel={subLabel}
        />
      </div>
    </div>
  )
}
