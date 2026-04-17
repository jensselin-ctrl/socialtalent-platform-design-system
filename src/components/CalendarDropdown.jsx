/**
 * CalendarDropdown — Scrollable month or year picker panel
 *
 * A 140×200px dropdown panel containing CalendarDropdownItem rows
 * with a vertical scrollbar. Used beneath CalendarMonthButton or
 * CalendarYearButton.
 *
 * Props:
 *   items         string[]  — list of labels (months or years)
 *   selected      string    — currently selected label (emerald text)
 *   onSelect      function  — called with the selected label
 *   className     string
 */

import { useRef, useState, useCallback } from 'react'
import CalendarDropdownItem from './CalendarDropdownItem'
import Scrollbar from './Scrollbar'

export default function CalendarDropdown({
  items = [],
  selected = '',
  onSelect,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    setScrollProgress(max > 0 ? el.scrollTop / max : 0)
  }, [])

  const totalHeight = items.length * 32
  const visibleHeight = 186
  const thumbRatio = totalHeight > 0 ? Math.min(1, visibleHeight / totalHeight) : 1

  return (
    <div
      className={[
        'relative w-[140px] h-[200px] bg-white rounded-[6px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] overflow-hidden',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="absolute top-0 bottom-0 left-0 right-[8px] overflow-y-auto pl-[14px] pt-[7px]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex flex-col">
          {items.map((label) => (
            <CalendarDropdownItem
              key={label}
              label={label}
              selected={label === selected}
              onClick={onSelect ? () => onSelect(label) : undefined}
            />
          ))}
        </div>
      </div>
      <div className="absolute right-[4px] top-1/2 -translate-y-1/2 h-[186px] pointer-events-none">
        <Scrollbar
          className="h-full"
          thumbRatio={thumbRatio}
          scrollProgress={scrollProgress}
        />
      </div>
    </div>
  )
}
