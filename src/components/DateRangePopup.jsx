/**
 * DateRangePopup — Custom date range picker popup
 *
 * Modal popup used to filter reports/analytics by a custom date range
 * (Figma node 11737-20705 — "Custom date range"). 954×709 white card with:
 *   • Top-right close (×) button
 *   • Centred title "Custom date range"
 *   • Left column: read-only From / To display fields (160px each)
 *   • Right column: range-aware month calendar (426px wide, 405px tall)
 *   • Bottom: Cancel + "Apply date range" CTAs
 *
 * The calendar reuses the existing CalendarHeader / CalendarDayOfWeek /
 * CalendarDate building blocks. Dates between the chosen start and end
 * are rendered in pastel via CalendarDate's `inRange` flag; the start
 * and end cells themselves use `selected` (emerald fill, white text).
 *
 * Range-selection logic:
 *   1. First click sets the start date (end is cleared)
 *   2. Second click sets the end date (if after start) OR resets start
 *      (if before the current start)
 *   3. Third click starts a new range
 *
 * Props
 *   value        { start: Date | null, end: Date | null }  (controlled)
 *   defaultValue { start: Date | null, end: Date | null }  (uncontrolled initial)
 *   onChange     function — called with { start, end } on every click
 *   onApply      function — called with { start, end } when Apply is clicked
 *   onCancel     function — called when Cancel is clicked
 *   onClose      function — called when the × button is clicked
 *   minYear      number   — lower bound for the year dropdown
 *   maxYear      number   — upper bound for the year dropdown
 *   weekStartsOn 'monday' | 'sunday'                        default: 'monday'
 *   className    string
 *
 * Usage
 *   const [range, setRange] = useState({ start: null, end: null })
 *   <DateRangePopup
 *     value={range}
 *     onChange={setRange}
 *     onApply={(r) => applyFilter(r)}
 *     onCancel={close}
 *     onClose={close}
 *   />
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import { XIcon, ArrowRightIcon } from '../Icons'
import CalendarDate from './CalendarDate'
import CalendarDayOfWeek from './CalendarDayOfWeek'
import CalendarDropdown from './CalendarDropdown'
import CalendarHeader from './CalendarHeader'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

// Normalise a Date to midnight for day-level comparisons.
function atMidnight(d) {
  const n = new Date(d)
  n.setHours(0, 0, 0, 0)
  return n
}

function isSameDay(a, b) {
  return (
    a && b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isBetween(d, start, end) {
  if (!d || !start || !end) return false
  const t = atMidnight(d).getTime()
  return t > atMidnight(start).getTime() && t < atMidnight(end).getTime()
}

// "DD/MM/YYYY" — matches the Figma display format (02/01/2025).
function formatDate(d) {
  if (!d) return ''
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`
}

/**
 * Read-only From/To display field — matches the Figma "Text Area" spec
 * (node 4799:1320): 160×42px bordered white box, 14px DemiBold value.
 */
function DateDisplay({ label, value }) {
  return (
    <div className="flex flex-col gap-[8px] w-[160px]">
      <p className="text-accent font-medium text-black leading-[20px]">
        {label}
      </p>
      <div
        className={[
          'flex items-center h-[42px] w-full',
          'bg-white border border-black rounded-[4px]',
          'shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]',
          'px-[12px] py-[8px] overflow-hidden',
        ].join(' ')}
      >
        <p className="text-sm font-demibold text-black leading-[18px]">
          {value || '\u00A0'}
        </p>
      </div>
    </div>
  )
}

export default function DateRangePopup({
  value,
  defaultValue = { start: null, end: null },
  onChange,
  onApply,
  onCancel,
  onClose,
  minYear,
  maxYear,
  weekStartsOn = 'monday',
  className = '',
}) {
  const isControlled = value !== undefined
  const [internalRange, setInternalRange] = useState(defaultValue)
  const range = isControlled ? value : internalRange
  const { start, end } = range || { start: null, end: null }

  const today = useMemo(() => new Date(), [])
  const initialView = start || today
  const [viewMonth, setViewMonth] = useState(initialView.getMonth())
  const [viewYear, setViewYear] = useState(initialView.getFullYear())
  const [openMenu, setOpenMenu] = useState(null) // 'month' | 'year' | null

  const calendarRef = useRef(null)

  // Close dropdowns on outside click (within the calendar card only).
  useEffect(() => {
    if (!openMenu) return
    const onDocClick = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [openMenu])

  // Year range for the dropdown.
  const currentYear = today.getFullYear()
  const yMin = minYear ?? currentYear - 10
  const yMax = maxYear ?? currentYear + 10
  const years = useMemo(() => {
    const arr = []
    for (let y = yMin; y <= yMax; y++) arr.push(String(y))
    return arr
  }, [yMin, yMax])

  const goPrev = () => {
    setOpenMenu(null)
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1) }
    else setViewMonth((m) => m - 1)
  }
  const goNext = () => {
    setOpenMenu(null)
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1) }
    else setViewMonth((m) => m + 1)
  }

  const emit = (next) => {
    if (!isControlled) setInternalRange(next)
    onChange?.(next)
  }

  // Click flow: start → end → start → end …
  // • No start: set start
  // • Start set, no end: click AFTER start → set end; click BEFORE start →
  //   reset start to the new earlier date (end still empty); click ON start →
  //   no-op (treat as still picking end)
  // • Both set: start a new range from this click
  const pickDate = (date) => {
    if (!start) { emit({ start: date, end: null }); return }
    if (start && !end) {
      if (atMidnight(date).getTime() < atMidnight(start).getTime()) {
        emit({ start: date, end: null })
      } else if (!isSameDay(date, start)) {
        emit({ start, end: date })
      }
      return
    }
    // Both already chosen — start fresh.
    emit({ start: date, end: null })
  }

  // Build 42-cell grid.
  const weekStartIdx = weekStartsOn === 'sunday' ? 0 : 1
  const firstOfMonth = new Date(viewYear, viewMonth, 1)
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate()
  const firstDow = firstOfMonth.getDay()
  const leading = (firstDow - weekStartIdx + 7) % 7

  const cells = []
  for (let i = leading; i > 0; i--) {
    const d = daysInPrevMonth - i + 1
    cells.push({ day: d, outside: true, date: new Date(viewYear, viewMonth - 1, d) })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, outside: false, date: new Date(viewYear, viewMonth, d) })
  }
  let trailDay = 1
  while (cells.length < 42) {
    cells.push({
      day: trailDay, outside: true,
      date: new Date(viewYear, viewMonth + 1, trailDay),
    })
    trailDay++
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Custom date range"
      className={[
        'relative w-[954px] bg-white rounded-[10px]',
        'shadow-[0px_0px_10px_0px_rgba(29,29,27,0.13)]',
        'overflow-hidden',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Close (×) — top-right */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-[33px] right-[29px] size-[24px] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
      >
        <XIcon size={24} />
      </button>

      {/* Centred column */}
      <div className="flex flex-col items-center gap-[40px] pt-[60px] pb-[80px]">
        {/* Title */}
        <p className="text-h4 font-demibold text-black leading-[21.9px] text-center">
          Custom date range
        </p>

        {/* Body row: From/To fields (left) + calendar (right) */}
        <div className="flex flex-col items-center gap-[60px]">
          <div className="flex items-start justify-between w-[656px]">
            <div className="flex flex-col gap-[20px] items-start">
              <DateDisplay label="From" value={formatDate(start)} />
              <DateDisplay label="To" value={formatDate(end)} />
            </div>

            {/* Calendar card */}
            <div
              ref={calendarRef}
              className={[
                'relative w-[426px] bg-white border border-white rounded-[20px]',
                'shadow-[0px_0px_10px_0px_rgba(29,29,27,0.13)]',
                'p-[24px]',
              ].join(' ')}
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

                <CalendarDayOfWeek weekStartsOn={weekStartsOn} />

                <div className="flex flex-wrap gap-y-[4px] w-[378px]">
                  {cells.map(({ day, outside, date }, i) => {
                    const isStart = isSameDay(date, start)
                    const isEnd = isSameDay(date, end)
                    const selected = (isStart || isEnd) && !outside
                    const between = isBetween(date, start, end) && !outside
                    return (
                      <CalendarDate
                        key={i}
                        day={day}
                        outside={outside}
                        selected={selected}
                        inRange={between}
                        onClick={() => pickDate(date)}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-[20px] items-start">
            <button
              type="button"
              onClick={onCancel}
              className="bg-white border border-ocean rounded-[4px] px-[20px] py-[12px] text-sm-strong font-demibold text-ocean hover:bg-pear transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onApply?.(range)}
              className="bg-emerald rounded-[4px] px-[20px] py-[12px] flex items-center gap-[16px] text-sm-strong font-demibold text-white hover:bg-leaf transition-colors"
            >
              Apply date range
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
