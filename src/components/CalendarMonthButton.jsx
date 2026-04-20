/**
 * CalendarMonthButton — Month selector trigger for calendar header
 *
 * Displays month name with a small lime dropdown triangle. Normal state
 * shows down triangle at baseline; active (open) state shows lime border
 * + up triangle at top (superscript position).
 *
 * The `month` prop accepts the full English month name. The button
 * renders an abbreviated label per Figma: Jan, Feb, Mar, April, May,
 * Jun, Jul, Aug, Sep, Oct, Nov, Dec (April and May remain full).
 *
 * Props:
 *   month         string    — full month name (e.g. 'January')
 *   active        boolean   — open/active state (lime border, up arrow)
 *   onClick       function  — click handler
 *   className     string
 */

const MONTH_LABELS = {
  January: 'Jan', February: 'Feb', March: 'Mar', April: 'April',
  May: 'May', June: 'Jun', July: 'Jul', August: 'Aug',
  September: 'Sep', October: 'Oct', November: 'Nov', December: 'Dec',
}

function TriangleDown() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M5.66051 0.221173L0.221173 5.66051C-0.2513 6.13299 0.0833249 6.94084 0.751504 6.94084H5.44084C6.26927 6.94084 6.94084 6.26927 6.94084 5.44084V0.751505C6.94084 0.083326 6.13299 -0.2513 5.66051 0.221173Z" fill="#97F881" transform="translate(1.06, 1.06)" />
    </svg>
  )
}

function TriangleUp() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M5.66051 0.221173L0.221173 5.66051C-0.2513 6.13299 0.0833249 6.94084 0.751504 6.94084H5.44084C6.26927 6.94084 6.94084 6.26927 6.94084 5.44084V0.751505C6.94084 0.083326 6.13299 -0.2513 5.66051 0.221173Z" fill="#97F881" transform="translate(1.06, 1.06) scale(1, -1) translate(0, -6.94084)" />
    </svg>
  )
}

export default function CalendarMonthButton({
  month = 'January',
  active = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-start gap-[2px] bg-white px-[12px] py-[10px] rounded-[4px]',
        // Always render a 2px border so width/height stay constant between
        // open (lime) and closed (transparent) states — prevents layout shift.
        'border-2',
        active
          ? 'border-lime shadow-[0_1px_1px_0_rgba(0,14,51,0.05)]'
          : 'border-transparent',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="text-h3 font-demibold text-black whitespace-nowrap leading-[29.3px]">
        {MONTH_LABELS[month] ?? month}
      </span>
      {/* 8×24px container matching Figma, chevron positioned at bottom (normal) or top (active) */}
      <div className="relative w-[8px] h-[24px] shrink-0">
        <div className={`absolute right-0 ${active ? 'top-[0px]' : 'bottom-[3px]'}`}>
          {active ? <TriangleUp /> : <TriangleDown />}
        </div>
      </div>
    </button>
  )
}
