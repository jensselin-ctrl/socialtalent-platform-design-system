/**
 * PlayerWithSidebar — Player + mission sidebar composed side-by-side
 *
 * Layout (always 1280px wide, 0px gap between the two columns):
 *
 *   Sidebar open  →  PlayerSidebar 326×537 │ Player Normal 954×537
 *   Sidebar closed → PlayerSidebar  85×673 │ Player Large  1195×673
 *
 * The Player canvas transitions smoothly between Normal and Large when
 * the sidebar toggles — both width/height of the canvas and the
 * left/bottom position of its Start-hover play button animate over
 * 400ms (defined inside `Player.jsx`). The sidebar itself snaps because
 * its open and closed frames are different element types (`<div>` vs
 * `<button>`); the Player carries the visible motion.
 *
 * Owns the sidebar `open` state internally; defaults to `true` so the
 * default render shows the Normal player + open mission stack.
 *
 * Children (when open) populate the sidebar's mission list — typically
 * a flat row of `<MissionBlock>` (Fragments are flattened by
 * `PlayerSidebar`).
 *
 * Props:
 *   src          string — required, video URL
 *   poster       string — optional poster
 *   defaultOpen  boolean (default true) — initial sidebar state
 *   children     mission rows for the open sidebar
 *   className    string
 */

import { useState } from 'react'
import Player from './Player'
import PlayerSidebar from './PlayerSidebar'

export default function PlayerWithSidebar({
  src,
  poster,
  defaultOpen = true,
  children,
  className = '',
}) {
  const [open, setOpen] = useState(defaultOpen)
  const toggle = () => setOpen(o => !o)

  return (
    // `overflow-hidden` on the outer wrapper clips the sidebar's left edges
    // and the player's right edges to the shared 10px corner radius — both
    // children stay rectangular internally.
    <div className={`flex items-start gap-0 rounded-[10px] overflow-hidden ${className}`}>
      <PlayerSidebar
        open={open}
        onToggle={toggle}
        className="shrink-0"
      >
        {children}
      </PlayerSidebar>
      <Player
        src={src}
        poster={poster}
        size={open ? 'normal' : 'large'}
        className="shrink-0"
      />
    </div>
  )
}
