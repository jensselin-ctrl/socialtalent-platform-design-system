/**
 * DatePicker — DateInput + Calendar popover combo
 *
 * Renders a DateInput field. Clicking anywhere in the field (or its
 * calendar icon) opens the Calendar popup, positioned to the right of
 * the field, bottom-aligned with the field, with a 24px horizontal gap.
 *
 * Selecting a date in the Calendar closes the popup and populates the
 * field with the formatted date (DD.MM.YYYY). Clicking outside the
 * component also closes the popup.
 *
 * The user can still type manually into the field; if a typed value
 * parses as a valid DD.MM.YYYY date the Calendar will preselect it on
 * next open.
 *
 * Props:
 *   value         string    — controlled "DD.MM.YYYY" string
 *   defaultValue  string    — initial value when uncontrolled
 *   onChange      function  — (nextValue: string, date: Date | null) => void
 *   label         string    — forwarded to DateInput
 *   hint          string    — forwarded to DateInput
 *   error         boolean   — forwarded to DateInput
 *   disabled      boolean   — forwarded to DateInput (also disables popup)
 *   placeholder   string    — forwarded to DateInput
 *   className     string    — applied to the outer wrapper
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import DateInput from './DateInput'
import Calendar from './Calendar'

/**
 * Positions the calendar exactly 24px to the right of the DateInput's
 * field row (the 40px-tall bordered box, not the wrapper which may
 * include label/hint). Bottom edge of the calendar is aligned with the
 * bottom of the field row.
 */
function CalendarPopup({ fieldRef, children }) {
  const [pos, setPos] = useState(null)

  useLayoutEffect(() => {
    const fieldEl = fieldRef.current
    if (!fieldEl) return
    // Find the bordered field row (the <input>'s parent <div>), not the
    // outer wrapper which may include label/hint rows.
    const input = fieldEl.querySelector('input')
    const row = input ? input.parentElement : fieldEl
    const rRect = row.getBoundingClientRect()
    const pRect = fieldEl.parentElement.getBoundingClientRect()
    setPos({
      left: rRect.right - pRect.left + 24,
      top: rRect.bottom - pRect.top,
    })
  }, [fieldRef])

  if (!pos) return null
  return (
    <div
      className="absolute z-20"
      style={{
        left: pos.left,
        top: pos.top,
        transform: 'translateY(-100%)', // bottom-align with field row
      }}
    >
      {children}
    </div>
  )
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function formatDate(d) {
  if (!d) return ''
  return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`
}

function parseDate(s) {
  if (!s) return null
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(s.trim())
  if (!m) return null
  const day = Number(m[1])
  const month = Number(m[2])
  const year = Number(m[3])
  const d = new Date(year, month - 1, day)
  if (
    d.getFullYear() !== year ||
    d.getMonth() !== month - 1 ||
    d.getDate() !== day
  ) return null
  return d
}

export default function DatePicker({
  value,
  defaultValue = '',
  onChange,
  label = '',
  hint = '',
  error = false,
  disabled = false,
  placeholder = '__.__.____',
  className = '',
}) {
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const current = isControlled ? value : internal

  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const fieldRef = useRef(null) // ref to the field row wrapper (DateInput)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const setValue = (nextStr, dateObj) => {
    if (!isControlled) setInternal(nextStr)
    onChange?.(nextStr, dateObj ?? parseDate(nextStr))
  }

  const handleInputChange = (nextStr) => {
    setValue(nextStr, parseDate(nextStr))
  }

  const handleDatePick = (date) => {
    setValue(formatDate(date), date)
    setOpen(false)
  }

  const openPopup = () => {
    if (!disabled) setOpen(true)
  }

  const selectedDate = parseDate(current)

  return (
    <div
      ref={rootRef}
      className={['relative inline-block', className].filter(Boolean).join(' ')}
    >
      {/* Make the whole field clickable to open the calendar. We wrap the
          DateInput in a click handler; the inner <input> still handles
          typing normally. */}
      <div ref={fieldRef} onClick={openPopup}>
        <DateInput
          value={current}
          onChange={handleInputChange}
          placeholder={placeholder}
          label={label}
          hint={hint}
          error={error}
          disabled={disabled}
          onCalendarClick={openPopup}
        />
      </div>

      {open && !disabled && (
        <CalendarPopup fieldRef={fieldRef}>
          <Calendar value={selectedDate} onChange={handleDatePick} />
        </CalendarPopup>
      )}
    </div>
  )
}
