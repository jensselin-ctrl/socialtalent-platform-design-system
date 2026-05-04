/**
 * MissionBlockArrows — 74×134 collapse / expand tile (Figma 5909-21402)
 *
 * Sits next to a mission block in the player sidebar. The tile is the full
 * click target — pastel by default, pistache on hover, with a 32px chevron
 * (right when closed, up when open) tinted black-75.
 *
 * Props:
 *   open        boolean — toggles chevron direction        default false
 *   hovered     boolean — force the pistache hover frame   default false
 *   fillHeight  boolean — stretch to parent height instead default false
 *                          of the fixed 134px (used inside
 *                          MissionBlock so the tile spans
 *                          the full mission card height)
 *   onClick     function
 *   className   string
 */

import { DropdownArrowRightIcon, DropdownArrowUpIcon } from '../Icons'

export default function MissionBlockArrows({
  open = false,
  hovered = false,
  fillHeight = false,
  onClick,
  className = '',
}) {
  const Icon = open ? DropdownArrowUpIcon : DropdownArrowRightIcon
  const bg = hovered ? 'bg-pistache' : 'bg-pastel hover:bg-pistache'
  // When `fillHeight` is set, drop the explicit height so the tile picks up
  // the parent flex row's stretched height (used inside MissionBlock).
  const height = fillHeight ? '' : 'h-[134px]'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center w-[74px] ${height} transition-colors ${bg} ${className}`}
    >
      <span className="text-black-75">
        <Icon size={32} />
      </span>
    </button>
  )
}
