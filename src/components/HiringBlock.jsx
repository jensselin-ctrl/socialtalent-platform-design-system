/**
 * HiringBlock — 628px home-page section shell (Figma "Hiring blocs", node 15698-24682)
 *
 * A titled white card that holds any combination of home-page content:
 *   - `InterviewMetricsBlock` (the perf / roles rows)
 *   - `HomeBlock` stacks (notification / interview / media lists)
 *   - `HomeBlock type="empty"` (start states)
 *   - Labelled sub-sections via `HiringBlock.SubSection`
 *   - Tight-stack lists via `HiringBlock.List` (8px gap, optional scroll)
 *
 * Figma variant matrix (Type × Status × Scroll) is produced entirely by
 * slotting different children in — there's no monolithic variant enum.
 *
 * Scroll lives on `HiringBlock.List`, NOT on `HiringBlock` itself — so a card
 * with both fixed content (e.g. a metrics row) and a scrollable list (e.g.
 * Catch up notifications) keeps the metrics pinned and only the list scrolls.
 *
 * Props:
 *   icon           ReactNode  — 24px leading glyph in the header
 *   title          string     — H4 section title (18px DemiBold)
 *   viewAllLabel   string     — "View all" CTA label                       default: "View all"
 *   onViewAll      function   — when present, renders the CTA; omit to hide
 *   children       ReactNode  — body content
 *   className      string
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import Scrollbar from './Scrollbar'

function SubSection({ title, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-[12px] items-start w-full ${className}`}>
      {title && (
        <p className="text-sm-strong font-demibold text-black leading-[18px]">
          {title}
        </p>
      )}
      {children}
    </div>
  )
}

/**
 * HiringBlock.List — tight-stack list of rows with 8px gap between items
 * (matches Figma's Upcoming interviews / Newest content / Activities / Catch
 * up body spacing).
 *
 * When `maxHeight` is supplied the list becomes a scroll pane with the
 * platform `Scrollbar` overlay on the right and the native browser scrollbar
 * hidden via `.scrollbar-hide`. Use this instead of passing `maxHeight` to the
 * outer `HiringBlock` when only the list should scroll (e.g. Catch up with a
 * fixed metrics row above).
 */
function List({ children, maxHeight, className = '' }) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ needed: false, ratio: 0.66, progress: 0 })

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const needed = el.scrollHeight > el.clientHeight + 1
    if (!needed) {
      setScroll((s) => (s.needed ? { needed: false, ratio: 0.66, progress: 0 } : s))
      return
    }
    const ratio = Math.max(0.1, Math.min(1, el.clientHeight / el.scrollHeight))
    const maxScroll = el.scrollHeight - el.clientHeight
    const progress = maxScroll > 0 ? el.scrollTop / maxScroll : 0
    setScroll({ needed: true, ratio, progress })
  }, [])

  useEffect(() => {
    if (!maxHeight) return
    update()
    const el = scrollRef.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [maxHeight, update])

  if (!maxHeight) {
    return (
      <div className={`flex flex-col gap-[8px] items-start w-full ${className}`}>
        {children}
      </div>
    )
  }

  return (
    <div className={`relative w-full ${className}`}>
      <div
        ref={scrollRef}
        className="overflow-y-auto scrollbar-hide pr-[8px]"
        style={{ maxHeight: `${maxHeight}px` }}
      >
        <div className="flex flex-col gap-[8px] items-start w-full">
          {children}
        </div>
      </div>
      {scroll.needed && (
        <div className="absolute right-0 top-0 bottom-0 w-1 pointer-events-none">
          <Scrollbar
            className="h-full"
            thumbRatio={scroll.ratio}
            scrollProgress={scroll.progress}
          />
        </div>
      )}
    </div>
  )
}

function ViewAllButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        shrink-0 flex items-center justify-center
        px-[16px] py-[8px] rounded-[4px]
        text-xs-strong font-demibold text-black leading-[14px]
        hover:bg-frost transition-colors
      "
    >
      {label}
    </button>
  )
}

export default function HiringBlock({
  icon,
  title = '',
  viewAllLabel = 'View all',
  onViewAll,
  children,
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-[20px] px-[32px] py-[24px] flex flex-col gap-[24px] w-[628px] ${className}`}
    >
      {/* ── Header ────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-[12px] shrink-0">
          {icon && (
            <span className="shrink-0 inline-flex size-[24px] items-center justify-center text-black">
              {icon}
            </span>
          )}
          <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
            {title}
          </p>
        </div>
        {onViewAll && <ViewAllButton label={viewAllLabel} onClick={onViewAll} />}
      </div>

      {/* ── Body ──────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-[24px] items-start w-full">
        {children}
      </div>
    </div>
  )
}

HiringBlock.SubSection = SubSection
HiringBlock.List = List
