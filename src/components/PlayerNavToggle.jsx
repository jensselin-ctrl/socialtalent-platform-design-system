/**
 * PlayerNavToggle — Player-side navigation toggle handle (Figma 891-4956)
 *
 * Pistache strip that doubles as a clickable handle for opening / closing
 * the player's side navigation. Two states:
 *
 *   state="open"   326×40 horizontal bar with « at the right edge — what
 *                  the user sees when the sidebar is expanded; clicking
 *                  collapses it.
 *   state="closed"  85×673 vertical bar with » near the top — the only
 *                  thing visible on the side when the sidebar is hidden;
 *                  clicking expands it.
 *
 * The whole bar is the click target. The `«` / `»` arrow auto-animates
 * 5px in the click direction on hover via the `group` parent class.
 *
 * Props:
 *   state       'open' | 'closed'   default: 'open'
 *   onToggle    function — fires on click
 *   className   string — overrides default size if you need to fit a
 *               specific layout (e.g. full-width header above the player)
 */

import CloseOpenArrows from './CloseOpenArrows'

export default function PlayerNavToggle({ state = 'open', onToggle, className = '' }) {
  if (state === 'open') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label="Close sidebar"
        aria-expanded="true"
        className={`group relative w-[326px] h-[40px] bg-pistache cursor-pointer ${className}`}
      >
        <span className="absolute right-[15px] top-1/2 -translate-y-1/2 pointer-events-none">
          <CloseOpenArrows direction="left" />
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Open sidebar"
      aria-expanded="false"
      className={`group relative w-[85px] h-[673px] bg-pistache cursor-pointer ${className}`}
    >
      <span className="absolute top-[20px] left-[calc(50%+3px)] -translate-x-1/2 pointer-events-none">
        <CloseOpenArrows direction="right" />
      </span>
    </button>
  )
}
