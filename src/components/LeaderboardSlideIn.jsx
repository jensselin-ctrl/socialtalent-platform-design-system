/**
 * LeaderboardSlideIn — Full leaderboard fold-out panel
 *
 * Figma node 1759-2758 ("Full leaderbord fold out"). Right-side
 * slide-in panel that extends the leaderboard from the My-progress
 * page to the full ranking. 515px wide × full window height
 * (`100vh`); the body scrolls inside the panel so the header stays
 * pinned.
 *
 * Composition (atomic):
 *   • Top: existing `LeaderboardHeader` (515×169 white card with the
 *     right-arrow hide button + H4 + two `FilterDropdown` triggers).
 *     `onClose` flows into `LeaderboardHeader.onHide` — clicking the
 *     arrow closes the slide-in.
 *   • Body: vertical stack of `LeaderboardBlock type="fullBoard"`
 *     rows with 4px gap, scrollable via `overflow-y-auto`. The native
 *     scrollbar is hidden via `.scrollbar-hide`; an overlay
 *     `Scrollbar` paints to the right of the row stack and only
 *     renders when the content overflows (same pattern as
 *     `AiChatSidebar` / `FeedbackBlock`).
 *
 * Slide animation:
 *   `transform: translateX(...)` toggled by the `open` prop, 300ms
 *   `ease-out`. Closed → `translate-x-full` (off-screen right).
 *   Open  → `translate-x-0`. Body remains in DOM either way so
 *   keyboard focus and scroll position survive the transition.
 *
 * Accessibility:
 *   • `role="dialog"` + `aria-modal="true"` so AT announces the
 *     overlay context.
 *   • Escape key closes (calls `onClose`).
 *
 * Props:
 *   open             boolean        — slide-in visibility
 *                                     default: false
 *   onClose          function       — called by the header arrow or
 *                                     Escape key
 *   embedded         boolean        — showcase / preview mode:
 *                                     renders the panel statically
 *                                     (no `position: fixed`, no
 *                                     slide animation, always
 *                                     visible). Pair with a height
 *                                     override via `className` (e.g.
 *                                     `h-[840px]`). Production
 *                                     usage stays on the default
 *                                     fixed slide-in mode.
 *                                     default: false
 *   metric           string         — passed through to
 *                                     `LeaderboardHeader`
 *   onMetricChange   function
 *   metricOptions    string[]
 *   period           string
 *   onPeriodChange   function
 *   periodOptions    string[]
 *   entries          { rank, name, points, state }[]
 *                                   — default seed = the 16 Figma
 *                                     sample rows
 *   className        string         — applied to the outer panel
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import LeaderboardHeader from './LeaderboardHeader'
import LeaderboardBlock from './LeaderboardBlock'
import Scrollbar from './Scrollbar'

const DEFAULT_ENTRIES = [
  { rank: 1,  name: 'Annabel Ferdinand',   points: 298, state: 'up' },
  { rank: 2,  name: 'Martin Nee',          points: 298, state: 'neutral' },
  { rank: 3,  name: 'Patricia Beston',     points: 298, state: 'up' },
  { rank: 4,  name: 'George Bryan',        points: 298, state: 'down' },
  { rank: 5,  name: 'Sean Parnell',        points: 298, state: 'down' },
  { rank: 6,  name: 'Irene Villar',        points: 298, state: 'up' },
  { rank: 7,  name: 'Geraint Jenkins',     points: 298, state: 'up' },
  { rank: 8,  name: 'Me',                  points: 298, state: 'neutral' },
  { rank: 9,  name: 'James van den Hout',  points: 298, state: 'neutral' },
  { rank: 10, name: 'Niall Hewson',        points: 298, state: 'down' },
  { rank: 11, name: 'Nicola McCarthy',     points: 298, state: 'down' },
  { rank: 12, name: "Vincent O'Donoghue",  points: 298, state: 'up' },
  { rank: 13, name: 'Deanna Higgins',      points: 298, state: 'down' },
  { rank: 14, name: 'Kate Doyle',          points: 298, state: 'up' },
  { rank: 15, name: 'Greg Johnston',       points: 298, state: 'up' },
  { rank: 16, name: 'Graham Campbell',     points: 298, state: 'up' },
]

export default function LeaderboardSlideIn({
  open = false,
  onClose,
  embedded = false,
  metric,
  onMetricChange,
  metricOptions,
  period,
  onPeriodChange,
  periodOptions,
  entries = DEFAULT_ENTRIES,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ thumbRatio: 1, progress: 0, overflows: false })

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflows = scrollHeight > clientHeight + 1
    setScroll({
      thumbRatio: overflows ? clientHeight / scrollHeight : 1,
      progress: overflows ? scrollTop / (scrollHeight - clientHeight) : 0,
      overflows,
    })
  }, [])

  // Recalc on entries change + on resize (full window height = 100vh,
  // so the viewport's height affects whether the list overflows).
  useEffect(() => {
    updateScroll()
    window.addEventListener('resize', updateScroll)
    return () => window.removeEventListener('resize', updateScroll)
  }, [entries, updateScroll])

  // Escape key closes — only meaningful in fixed slide-in mode
  useEffect(() => {
    if (embedded || !open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [embedded, open, onClose])

  // Embedded mode strips the fixed positioning + slide animation so
  // the panel can sit inline (showcase / preview). Height is owned
  // by the caller via `className`.
  const baseClasses = embedded
    ? 'relative w-[515px] bg-white overflow-hidden'
    : [
        'fixed top-0 right-0 w-[515px] h-screen bg-white z-50',
        'transform transition-transform duration-300 ease-out',
        'overflow-hidden',
        open ? 'translate-x-0' : 'translate-x-full pointer-events-none',
      ].join(' ')

  return (
    <div
      role={embedded ? undefined : 'dialog'}
      aria-modal={embedded ? undefined : 'true'}
      aria-hidden={embedded ? undefined : !open}
      className={[baseClasses, className].filter(Boolean).join(' ')}
    >
      {/* Pinned header — passes onClose through to the right-arrow
          hide button (LeaderboardHeader's `onHide`). */}
      <LeaderboardHeader
        metric={metric}
        onMetricChange={onMetricChange}
        metricOptions={metricOptions}
        period={period}
        onPeriodChange={onPeriodChange}
        periodOptions={periodOptions}
        onHide={onClose}
      />

      {/* Scrollable row stack — left:24, top:199, bottom:0,
          right:72 (per Figma — 411 row + 4 gap + 4 scrollbar +
          right margin). `scrollbar-hide` removes the native
          scrollbar; the overlay below paints over it. */}
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className="absolute left-[24px] right-[72px] top-[199px] bottom-0 overflow-y-auto scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex flex-col gap-[4px] items-start pb-[24px]">
          {entries.map((entry, i) => (
            <LeaderboardBlock
              key={`${entry.rank}-${entry.name}-${i}`}
              type="fullBoard"
              state={entry.state}
              rank={entry.rank}
              name={entry.name}
              points={entry.points}
            />
          ))}
        </div>
      </div>

      {/* Overlay scrollbar — only when content overflows. Pinned at
          left:439, sized to match the scroll viewport's vertical
          span. */}
      {scroll.overflows && (
        <div className="absolute left-[439px] top-[199px] bottom-[24px] w-[4px] pointer-events-none">
          <Scrollbar
            thumbRatio={scroll.thumbRatio}
            scrollProgress={scroll.progress}
            className="h-full"
          />
        </div>
      )}
    </div>
  )
}
