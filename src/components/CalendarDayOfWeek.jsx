/**
 * CalendarDayOfWeek — Day-of-week header row for calendar grid
 *
 * Displays a row of 7 day abbreviations (Mo Tu We Th Fr Sa Su).
 * Each cell matches CalendarDate dimensions (54×44px).
 *
 * Props:
 *   weekStartsOn  'monday' | 'sunday'  — first day of week    default: 'monday'
 *   className      string
 */

const DAYS_MONDAY = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const DAYS_SUNDAY = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function CalendarDayOfWeek({
  weekStartsOn = 'monday',
  className = '',
}) {
  const days = weekStartsOn === 'sunday' ? DAYS_SUNDAY : DAYS_MONDAY

  return (
    <div className={['flex', className].filter(Boolean).join(' ')}>
      {days.map((day, i) => (
        <div
          key={`${day}-${i}`}
          className="flex items-center justify-center w-[54px] h-[44px] rounded-[4px]"
        >
          <span className="text-h4 font-demibold text-emerald text-center">
            {day}
          </span>
        </div>
      ))}
    </div>
  )
}
