/**
 * CalendarDropdownItem — Selectable month/year option in calendar dropdown
 *
 * A single row in the month or year picker dropdown.
 * 112×32px with left-aligned DemiBold text.
 *
 * Props:
 *   label         string    — display text (e.g. 'January', '2024')
 *   selected      boolean   — selected state (emerald text)
 *   onClick       function  — click handler
 *   className     string
 */

export default function CalendarDropdownItem({
  label = 'January',
  selected = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'w-[112px] h-[32px] rounded-[4px] pl-[4px] flex items-center',
        'text-accent font-demibold whitespace-nowrap',
        selected ? 'text-emerald' : 'text-black-75',
        !selected ? 'hover:bg-frost' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {label}
    </button>
  )
}
