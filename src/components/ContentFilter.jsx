/**
 * ContentFilter — Labelled row of pill filter buttons, one active at a time.
 *
 * Props:
 *   label    string    — Row label shown before the buttons   default: 'Type of content'
 *   options  string[]  — List of filter option labels         default: ['Learning paths','Missions','Courses']
 *   value    string    — Currently active option
 *   onChange function  — (value: string) => void
 *   className string
 */

export default function ContentFilter({
  label = 'Type of content',
  options = ['Learning paths', 'Missions', 'Courses'],
  value,
  onChange,
  className = '',
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Label */}
      <span className="text-sm font-demibold text-black shrink-0">{label}</span>

      {/* Pill buttons */}
      {options.map((option) => {
        const active = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange?.(option)}
            className={[
              'rounded-[12.5px] border px-4 py-1 text-sm transition-colors whitespace-nowrap',
              active
                ? 'bg-black border-black text-white font-demibold'
                : 'bg-transparent border-black text-black font-regular hover:bg-pistache hover:border-pistache',
            ].join(' ')}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
