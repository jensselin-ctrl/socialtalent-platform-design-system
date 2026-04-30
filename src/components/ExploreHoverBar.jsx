/**
 * ExploreHoverBar — Hover-action overlay strip for Explore content cards
 * (Figma node 667-5471, 5 variants: Default / Hover play / Hover save /
 * Hover recommend / Hover copy link).
 *
 * Sits at the bottom of an Explore content card. The bar itself is a
 * 329×55 overlay-tinted strip with the bottom corners rounded (matching
 * the card's 16 px corner radius). Inside: a 36 px lime-on-ocean Play
 * button + 3 × 20 px white icon buttons (Save / Recommend / Copy link).
 *
 * Hover behaviour is pure CSS via Tailwind's named groups: each action
 * is its own named-group wrapper, and its label (`Start` / `Save` /
 * `Recommend` / `Copy link`) lives in a hidden span that becomes visible
 * via the matching `group-hover/<name>:inline` modifier. No JS state
 * needed — the row reflows naturally when the label appears, matching
 * every Figma frame.
 *
 * Note on Tailwind named-group syntax: the modifiers must appear as
 * literal class strings in the source so the JIT compiler can pick them
 * up. Each action is therefore inlined with its own hardcoded
 * `group/<name>` + `group-hover/<name>:inline` pair rather than templated.
 *
 * Atomic composition: reuses `RoundFilledButton type="play" size={36}`
 * (which already handles its own lime ↔ ocean two-tone hover) for the
 * Play action, and `SaveIcon` / `RecommendIcon` / `CopyLinkIcon` from
 * the icon library for the trailing icon buttons. No new SVG assets.
 *
 * Props:
 *   onPlay        function   — Play button click handler
 *   onSave        function   — Save icon click handler
 *   onRecommend   function   — Recommend icon click handler
 *   onCopyLink    function   — Copy link icon click handler
 *   width         number     default: 329
 *   className     string
 */

import RoundFilledButton from './RoundFilledButton'
import { SaveIcon, RecommendIcon, CopyLinkIcon } from '../Icons'

const LABEL_CLS =
  'hidden text-xs-strong font-demibold leading-[14px] whitespace-nowrap'

export default function ExploreHoverBar({
  onPlay,
  onSave,
  onRecommend,
  onCopyLink,
  width = 329,
  className = '',
}) {
  return (
    <div
      className={`flex h-[55px] items-center gap-[16px] px-[26px] bg-overlay rounded-bl-[16px] rounded-br-[16px] ${className}`}
      style={{ width }}
    >
      {/* Play — RoundFilledButton already swaps lime ↔ ocean on hover.
          Wrapping it in `group/play` so its inline "Start" label fades
          in when the play disc is hovered. */}
      <div className="group/play inline-flex items-center gap-[8px]">
        <RoundFilledButton type="play" size={36} onClick={onPlay} />
        <span className={`${LABEL_CLS} group-hover/play:inline text-white`}>
          Start
        </span>
      </div>

      <div className="inline-flex items-center gap-[12px]">
        <button
          type="button"
          onClick={onSave}
          aria-label="Save"
          className="group/save inline-flex items-center gap-[8px] text-white"
        >
          <SaveIcon size={20} />
          <span className={`${LABEL_CLS} group-hover/save:inline`}>Save</span>
        </button>

        <button
          type="button"
          onClick={onRecommend}
          aria-label="Recommend"
          className="group/recommend inline-flex items-center gap-[8px] text-white"
        >
          <RecommendIcon size={20} />
          <span className={`${LABEL_CLS} group-hover/recommend:inline`}>
            Recommend
          </span>
        </button>

        <button
          type="button"
          onClick={onCopyLink}
          aria-label="Copy link"
          className="group/copy inline-flex items-center gap-[8px] text-white"
        >
          <CopyLinkIcon size={20} />
          <span className={`${LABEL_CLS} group-hover/copy:inline`}>
            Copy link
          </span>
        </button>
      </div>
    </div>
  )
}
