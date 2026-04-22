/**
 * FreeTrialBlock — Selectable learning-path card for free-trial signup
 *
 * Figma node 1678-9776. 628px-wide white card used on the free-trial
 * signup flow to let users pick which learning path to start with.
 * Composed of a full-bleed header image, a `ContentMetaRow` meta
 * strip, a title + description block, a presenter row, and a
 * `RadioButton` selector with label.
 *
 * Atomic composition — reuses `ContentMetaRow`, `PresenterImageCircle`,
 * and `RadioButton` from the library. No duplicated meta-row or
 * avatar logic.
 *
 * Props
 *   image        string   — full-bleed header image URL (typically a
 *                            wide 16:9 presenter/video frame)
 *   imageAlt     string
 *   type         "learning-path" | "mission" | "course"
 *                          — drives the meta row icon + label.
 *                            Default "learning-path"
 *   duration     string   — e.g. "28 mins"
 *   count        number   — sub-content count (missions for LP,
 *                            courses for mission, etc.)
 *   points       number   — optional XP points (mission / course)
 *   title        string   — card title (18px DemiBold)
 *   description  string   — body paragraph (14px Regular)
 *   presenter    `{ name, photo? }` — presenter info. `photo`
 *                            is the same 16:9 source image used for
 *                            `PresenterImageCircle size="small"`.
 *   selected     boolean  — highlights the border + fills radio
 *   onSelect     function — fired on card / radio click
 *   selectLabel  string   — default "Select this learning path"
 *   className    string
 *
 * Usage
 *   <FreeTrialBlock
 *     image={debbieImg}
 *     title="Licensed Inclusive Leader"
 *     duration="28 mins"
 *     count={1}
 *     description="Teams will perform at their best when …"
 *     presenter={{ name: 'Cobih Obih', photo: cobihImg }}
 *     selected={pick === 'inclusive'}
 *     onSelect={() => setPick('inclusive')}
 *   />
 */

import ContentMetaRow from './ContentMetaRow'
import PresenterImageCircle from './PresenterImageCircle'
import RadioButton from './RadioButton'

export default function FreeTrialBlock({
  image,
  imageAlt = '',
  type = 'learning-path',
  duration,
  count,
  points,
  title,
  description,
  presenter,
  selected = false,
  onSelect,
  selectLabel = 'Select this learning path',
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        'w-[628px] bg-white rounded-[10px] overflow-hidden text-left',
        'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        'transition-colors',
        // Emerald border when selected; transparent placeholder
        // border otherwise so the card doesn't jump by 1px when it
        // enters the selected state.
        selected ? 'border border-emerald' : 'border border-transparent',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Header image — full-bleed at top of the card. Figma renders
          the 16:9 source at 628×353 inside a 628×200 mask offset
          12px down (mask-position 0 12 + image mt -12). We replicate
          that with a 200px-tall overflow-hidden wrapper + a
          full-width image shifted up by 12px, so the visible window
          aligns with the upper portion of the image and the
          presenter's face sits at the correct vertical position. */}
      {image && (
        <div className="relative w-full h-[200px] overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-auto block -mt-[12px]"
          />
        </div>
      )}

      {/* Content column — 580px wide, centred below the image with
          27px gap and 40px bottom padding (matches Figma). */}
      <div className="flex flex-col items-start w-[580px] mx-auto pt-[27px] pb-[40px] gap-[32px]">
        <div className="flex flex-col items-start gap-[4px] w-full">
          <ContentMetaRow
            type={type}
            duration={duration}
            count={count}
            points={points}
          />
          {title && (
            <p className="text-h4 font-demibold text-black leading-[21.9px] w-full">
              {title}
            </p>
          )}
          {description && (
            <p className="text-sm font-regular text-black leading-[18px] w-full">
              {description}
            </p>
          )}
          {presenter && (
            <div className="flex items-center gap-[12px] mt-[8px]">
              <p className="text-sm text-black leading-[18px] whitespace-nowrap">
                <span className="font-demibold">Presenter: </span>
                <span className="font-regular">{presenter.name}</span>
              </p>
              {presenter.photo && (
                <PresenterImageCircle
                  size="small"
                  src={presenter.photo}
                  alt={presenter.name}
                />
              )}
            </div>
          )}
        </div>

        {/* Select row — reuses RadioButton big variant. `onClick` on
            the row already commits selection via the outer button. */}
        <div className="flex items-center gap-[16px]">
          <RadioButton
            size="big"
            checked={selected}
            onChange={() => {}}
            ariaLabel={selectLabel}
          />
          <span className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">
            {selectLabel}
          </span>
        </div>
      </div>
    </button>
  )
}
