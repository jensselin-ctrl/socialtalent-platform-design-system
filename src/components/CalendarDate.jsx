/**
 * CalendarDate — Single calendar date cell
 *
 * A 54x44px cell displaying a day number with multiple visual states
 * for use in calendar grid layouts.
 *
 * Props:
 *   day           number    — day number to display (1–31)
 *   selected      boolean   — selected state (emerald bg, white text)
 *   today         boolean   — today marker (emerald 2px border when not selected)
 *   disabled      boolean   — disabled with strikethrough line
 *   outside       boolean   — outside current month (no background, muted text)
 *   inRange       boolean   — falls between the start/end of a selected range
 *                              (pastel bg, black-75 text) — used by range pickers
 *                              (e.g. DateRangePopup). Ignored when `selected`.
 *   onClick       function  — click handler
 *   className     string
 *
 * Visual states (priority order):
 *   disabled + outside  → no bg, muted text, strikethrough
 *   disabled            → no bg, text, strikethrough
 *   selected + today    → emerald bg, white text
 *   selected            → emerald bg, white text
 *   today (not selected)→ white bg, emerald 2px border, black text
 *   outside             → black-2-5 bg, black-75 text (dimmed, non-interactive)
 *   regular             → white bg, black text
 *   hover (CSS only)    → pastel bg, black-75 text (today hover keeps black text + emerald border)
 */

export default function CalendarDate({
  day = 1,
  selected = false,
  today = false,
  disabled = false,
  outside = false,
  inRange = false,
  onClick,
  className = '',
}) {
  const isInteractive = !disabled && !outside && !!onClick

  const cellClasses = [
    'relative flex items-center justify-center w-[54px] h-[44px] rounded-[4px]',
    className,
  ].filter(Boolean).join(' ')

  const innerClasses = [
    'flex items-center justify-center w-[50px] h-[44px] rounded-[4px]',
    'text-h4 font-demibold leading-[21.9px] text-center',
    disabled
      ? 'bg-transparent text-black-75'
      : selected
        ? 'bg-emerald text-white'
        : today
          ? 'bg-white border-2 border-emerald text-black'
          : outside
            ? 'bg-black-2-5 text-black-75'
            : inRange
              ? 'bg-pastel text-black-75'
              : 'bg-white text-black',
    isInteractive && !today ? 'hover:bg-pastel hover:text-black-75' : '',
    today && isInteractive && !selected ? 'hover:bg-pastel hover:border-emerald hover:text-black' : '',
  ].filter(Boolean).join(' ')

  const Tag = isInteractive ? 'button' : 'div'

  return (
    <Tag
      className={cellClasses}
      {...(isInteractive ? { type: 'button', onClick } : {})}
    >
      <div className={innerClasses}>
        {day}
      </div>

      {disabled && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20px] h-[3px] bg-black-75 rounded-full" />
      )}
    </Tag>
  )
}
