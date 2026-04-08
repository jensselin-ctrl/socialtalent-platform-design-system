/**
 * IconActionButton — Small icon button with tooltip on hover
 *
 * Default: transparent background, 20px icon, 4px padding.
 * Hover: background switches to lime, ocean tooltip appears above.
 * Reuses the existing Tooltip component for the bubble + caret.
 *
 * Props:
 *   icon      JSX     — 20px icon, e.g. <ArrowDownIcon size={20} />
 *   label     string  — tooltip text and aria-label              default: ''
 *   onClick   function
 *   className string
 */

import Tooltip from './Tooltip'

export default function IconActionButton({ icon, label = '', onClick, className = '' }) {
  return (
    <div className={`relative group inline-flex ${className}`}>

      {/* Tooltip — fades in above on hover */}
      <div className="
        absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2
        opacity-0 group-hover:opacity-100 transition-opacity
        pointer-events-none z-10 whitespace-nowrap
      ">
        <Tooltip text={label} size="Big" align="Center" />
      </div>

      {/* Button */}
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="flex items-center justify-center p-[4px] rounded-[4px] bg-transparent group-hover:bg-lime transition-colors"
      >
        <div className="size-[20px] flex items-center justify-center shrink-0">
          {icon}
        </div>
      </button>

    </div>
  )
}
