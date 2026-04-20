/**
 * Calendar — Fully functional month/year calendar date picker
 *
 * Assembles the calendar sub-components into a working date picker:
 *   • Prev/Next month navigation (round 44px arrow buttons)
 *   • Month + Year trigger buttons that open dropdown pickers
 *   • Click-outside closes open dropdowns
 *   • Day-of-week header (Mo–Su by default)
 *   • 6-row date grid (42 cells) with leading/trailing days from
 *     previous/next month rendered as `outside`
 *   • "Today" highlighted with emerald 2px border
 *   • Selected date highlighted with emerald fill + white text
 *
 * Props:
 *   value          Date | null  — currently selected date (controlled)
 *   defaultValue   Date | null  — initial date when uncontrolled
 *   onChange       function     — (date: Date) => void
 *   weekStartsOn   'monday' | 'sunday'  default: 'monday'
 *   minYear        number       — lower bound for year dropdown (default: currentYear - 10)
 *   maxYear        number       — upper bound for year dropdown (default: currentYear + 10)
 *   className      string
 *
 * Usage:
 *   const [date, setDate] = useState(new Date())
 *   <Calendar value={date} onChange={setDate} />
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import CalendarDate from './CalendarDate'
import CalendarDayOfWeek from './CalendarDayOfWeek'
import CalendarDropdown from './CalendarDropdown'
import CalendarHeader from './CalendarHeader'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function isSameDay(a, b) {
  return (
    a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export default function Calendar({
  value,
  defaultValue = null,
  onChange,
  weekStartsOn = 'monday',
  minYear,
  maxYear,
  className = '',
}) {
  const isControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue)
  const selected = isControlled ? value : internalValue

  const today = useMemo(() => new Date(), [])
  const initialView = selected || today
  const [viewMonth, setViewMonth] = useState(initialView.getMonth())
  const [viewYear, setViewYear] = useState(initialView.getFullYear())
  const [openMenu, setOpenMenu] = useState(null) // 'month' | 'year' | null

  const rootRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    if (!openMenu) return
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [openMenu])

  // Year range for dropdown
  const currentYear = today.getFullYear()
  const yMin = minYear ?? currentYear - 10
  const yMax = maxYear ?? currentYear + 10
  const years = useMemo(() => {
    const arr = []
    for (let y = yMin; y <= yMax; y++) arr.push(String(y))
    return arr
  }, [yMin, yMax])

  // Navigation
  const goPrev = () => {
    setOpenMenu(null)
    if (viewMonth === 0) {
      setViewMonth(11); setViewYear((y) => y - 1)
    } else setViewMonth((m) => m - 1)
  }
  const goNext = () => {
    setOpenMenu(null)
    if (viewMonth === 11) {
      setViewMonth(0); setViewYear((y) => y + 1)
    } else setViewMonth((m) => m + 1)
  }

  const pickDate = (date) => {
    if (!isControlled) setInternalValue(date)
    onChange?.(date)
  }

  // Build 42-cell grid (6 weeks x 7 days)
  const weekStartIdx = weekStartsOn === 'sunday' ? 0 : 1 // JS: Sun=0
  const firstOfMonth = new Date(viewYear, viewMonth, 1)
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate()

  // how many days from previous month to show as leading outside days
  const firstDow = firstOfMonth.getDay() // 0..6 (Sun..Sat)
  const leading = (firstDow - weekStartIdx + 7) % 7

  const cells = []
  // leading (previous month)
  for (let i = leading; i > 0; i--) {
    const d = daysInPrevMonth - i + 1
    const dateObj = new Date(viewYear, viewMonth - 1, d)
    cells.push({ day: d, outside: true, date: dateObj })
  }
  // current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, outside: false, date: new Date(viewYear, viewMonth, d) })
  }
  // trailing to reach 42
  let trailDay = 1
  while (cells.length < 42) {
    cells.push({
      day: trailDay,
      outside: true,
      date: new Date(viewYear, viewMonth + 1, trailDay),
    })
    trailDay++
  }

  return (
    <div
      ref={rootRef}
      className={[
        'relative inline-block bg-white border border-white',
        'rounded-[20px] p-[24px]',
        // Figma "Drop 1": 0 0 10px rgba(29,29,27,0.13)
        'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex flex-col gap-[12px] items-start">
        <CalendarHeader
          month={MONTHS[viewMonth]}
          year={String(viewYear)}
          monthActive={openMenu === 'month'}
          yearActive={openMenu === 'year'}
          onMonthClick={() => setOpenMenu(openMenu === 'month' ? null : 'month')}
          onYearClick={() => setOpenMenu(openMenu === 'year' ? null : 'year')}
          onPrev={goPrev}
          onNext={goNext}
        >
          {openMenu === 'month' && (
            <div className="absolute left-0 top-full mt-[6px] z-10">
              <CalendarDropdown
                items={MONTHS}
                selected={MONTHS[viewMonth]}
                onSelect={(m) => {
                  setViewMonth(MONTHS.indexOf(m))
                  setOpenMenu(null)
                }}
              />
            </div>
          )}
          {openMenu === 'year' && (
            <div className="absolute right-0 top-full mt-[6px] z-10">
              <CalendarDropdown
                items={years}
                selected={String(viewYear)}
                onSelect={(y) => {
                  setViewYear(Number(y))
                  setOpenMenu(null)
                }}
              />
            </div>
          )}
        </CalendarHeader>

        {/* Day-of-week row */}
        <CalendarDayOfWeek weekStartsOn={weekStartsOn} />

        {/* Dates grid — 7 cells × 54px = 378px, 4px row gap */}
        <div className="flex flex-wrap gap-y-[4px] w-[378px]">
          {cells.map(({ day, outside, date }, i) => {
            const isToday = isSameDay(date, today)
            const isSelected = isSameDay(date, selected)
            return (
              <CalendarDate
                key={i}
                day={day}
                outside={outside}
                today={isToday && !outside}
                selected={isSelected && !outside}
                onClick={() => pickDate(date)}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
