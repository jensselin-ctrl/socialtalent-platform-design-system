/**
 * Fullscreen — Player action-bar fullscreen toggle (Figma 1529-10372)
 *
 * Four frames captured by `fullscreen` × hover:
 *
 *   Fullscreen (idle)         20×20 `ExpandIcon`   — no tooltip
 *   Fullscreen hover          Same icon + "Fullscreen" tooltip floating
 *                             38px above (PlayerChoice-small frame, 64px
 *                             wide, right-aligned with the icon).
 *   Exit fullscreen (idle)    20×20 `MinimizeIcon` — no tooltip
 *   Exit fullscreen hover     Same icon + "Exit fullscreen" tooltip
 *                             (PlayerChoice-small frame, 80px wide,
 *                             right-aligned with the icon).
 *
 * Both tooltips sit `bottom-full mb-[8px] right-0` so their right edge
 * aligns with the icon's right edge per Figma (the `left-[-44px]` /
 * `right-0` offsets in the source resolve to the same right-anchored
 * placement). Tooltip uses the canonical PlayerChoice-small style:
 * `bg-black rounded-[4px] p-[8px]` + 10px Medium white text.
 *
 * Tooltip reveal: `hovered` prop forces it open; otherwise CSS `:hover`
 * via the `group` wrapper. The wrapper extends down 8px (via `pb-[8px]`)
 * to bridge the gap so the mouse can travel from the icon up into the
 * tooltip without dropping the hover.
 *
 * Props:
 *   fullscreen  boolean   default false — current player fullscreen state
 *   hovered     boolean   default false — force the tooltip open (showcase)
 *   onClick     function — fired on icon click
 *   className   string
 */

import { ExpandIcon, MinimizeIcon } from '../Icons'

export default function Fullscreen({
  fullscreen = false,
  hovered = false,
  onClick,
  className = '',
}) {
  const Icon = fullscreen ? MinimizeIcon : ExpandIcon
  const label = fullscreen ? 'Exit fullscreen' : 'Fullscreen'

  const revealClass = hovered
    ? 'opacity-100 pointer-events-auto'
    : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'

  return (
    <div className={`group relative size-[20px] ${className}`}>
      {/* Tooltip — PlayerChoice-small frame, right-aligned with the icon.
          `pb-[8px]` is on the wrapper (not `mb-[8px]`) so the wrapper's hit
          area bridges the 8px gap to the icon. */}
      <div
        className={`absolute bottom-full pb-[8px] right-0 transition-opacity ${revealClass}`}
      >
        <div className="bg-black rounded-[4px] p-[8px] flex items-center justify-center">
          <span className="text-[10px] leading-[14px] font-medium text-white whitespace-nowrap">
            {label}
          </span>
        </div>
      </div>

      {/* Icon trigger */}
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="size-[20px] flex items-center justify-center text-white"
      >
        <Icon size={20} />
      </button>
    </div>
  )
}
