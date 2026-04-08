/**
 * ContentFilter — Labelled row of pill filter buttons, one active at a time.
 * Uses FilterButton internally for consistent styling.
 *
 * Props:
 *   label    string    — Row label shown before the buttons   default: 'Type of content'
 *   options  string[]  — List of filter option labels         default: ['Learning paths','Missions','Courses']
 *   value    string    — Currently active option
 *   onChange function  — (value: string) => void
 *   className string
 */

import FilterButton from './FilterButton'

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

      {/* Reuse FilterButton for consistent pill styling */}
      {options.map((option) => (
        <FilterButton
          key={option}
          active={option === value}
          onClick={() => onChange?.(option)}
        >
          {option}
        </FilterButton>
      ))}
    </div>
  )
}
