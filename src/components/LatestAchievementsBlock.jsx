/**
 * LatestAchievementsBlock — "Latest achievements" gallery card
 *
 * Figma node 1871-28489 ("Latest achievements block"). 1280×auto
 * white rounded-20 card composing the existing primitives:
 *   • Header: H4 "Latest achievements" + 20px `InfoIcon` on the
 *     left, 186px `FilterDropdown` ("All" by default) on the right.
 *   • Body: a `flex flex-wrap justify-center gap-[24px]` grid of
 *     6 `AchievementBlock` cards (Certificate / Badge alternating
 *     in the Figma sample). Each card gets a 5px diffuse "Drop-1"
 *     shadow per Figma so the cards lift off the white surface.
 *   • Footer: bottom-right outlined ocean `Button` (alt secondary,
 *     small) with `ArrowRightIcon` — "More Badges, Certificates".
 *
 * Layout uses `flex flex-col gap-[59px] items-end p-[40px]`. Both
 * the header and the grid are `w-[1200px]` (the full content width
 * after the 40px outer padding); the More CTA right-aligns
 * naturally via `items-end` on the column.
 *
 * Props:
 *   items            { type, title, awardedDate }[]
 *                    — default seed = the 6 Figma sample cards
 *   filter           string                   default: 'All'
 *   onFilterChange   function                 — `(value) => void`
 *   filterOptions    string[]                 default: ['All',
 *                                                'Certificates',
 *                                                'Badges']
 *   onMoreClick      function                 — fires the bottom CTA
 *   moreLabel        string                   default:
 *                                              'More Badges, Certificates'
 *   className        string
 */

import { useState } from 'react'
import { InfoIcon, ArrowRightIcon } from '../Icons'
import AchievementBlock from './AchievementBlock'
import FilterDropdown from './FilterDropdown'
import Button from './Button'

const DEFAULT_ITEMS = [
  { type: 'certificate', title: 'How to manage Multigenerational teams',                          awardedDate: '19th Dec 2023' },
  { type: 'badge',       title: 'Disciplined Learner',                                            awardedDate: '19th Dec 2023' },
  { type: 'certificate', title: "Love it, don't leave it: How to achieve workplace satisfaction", awardedDate: '19th Dec 2023' },
  { type: 'badge',       title: 'The multigenerational workplace',                                awardedDate: '19th Dec 2023' },
  { type: 'certificate', title: 'How to Ace a Job Interview',                                     awardedDate: '19th Dec 2023' },
  { type: 'badge',       title: 'The Manual for Being an Ally',                                   awardedDate: '19th Dec 2023' },
]

const DEFAULT_FILTERS = ['All', 'Certificates', 'Badges']

// "Drop 1" shadow from the Figma effect token — 0×0 spread, 5px
// blur, 13% black. Tailwind arbitrary `drop-shadow-*` paints it on
// each card so they lift off the white parent.
const DROP_1 = 'drop-shadow-[0px_0px_5px_rgba(29,29,27,0.13)]'

export default function LatestAchievementsBlock({
  items = DEFAULT_ITEMS,
  filter = 'All',
  onFilterChange,
  filterOptions = DEFAULT_FILTERS,
  onMoreClick,
  moreLabel = 'More Badges, Certificates',
  className = '',
}) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={[
        'bg-white rounded-[20px] w-[1280px] p-[40px]',
        'flex flex-col gap-[59px] items-end',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Header — title + filter */}
      <div className="flex items-center justify-between w-[1200px]">
        <div className="flex gap-[12px] h-[25px] items-center">
          <h4 className="text-h4 font-demibold leading-[21.9px] text-black whitespace-nowrap">
            Latest achievements
          </h4>
          <InfoIcon size={20} />
        </div>
        <FilterDropdown
          options={filterOptions}
          value={filter}
          onChange={(next) => onFilterChange?.(next)}
          open={open}
          onOpenChange={setOpen}
          width={186}
        />
      </div>

      {/* Achievement grid — 3 per row × 2 rows for the Figma sample;
          callers can pass any number of items, the wrap handles it. */}
      <div className="flex flex-wrap gap-[24px] items-start justify-center w-full">
        {items.map((item, i) => (
          <AchievementBlock
            key={`${item.type}-${item.title}-${i}`}
            type={item.type}
            title={item.title}
            awardedDate={item.awardedDate}
            className={DROP_1}
          />
        ))}
      </div>

      {/* Footer CTA — outlined ocean small button, right-aligned via
          the parent column's `items-end`. */}
      <Button
        variant="secondary"
        alt
        size="small"
        iconRight={<ArrowRightIcon />}
        onClick={onMoreClick}
      >
        {moreLabel}
      </Button>
    </div>
  )
}
