/**
 * IconActionButton — Small icon button with tooltip on hover
 *
 * Default: transparent background, 4px padding.
 * Hover: background switches to lime, ocean tooltip appears above.
 * Reuses the existing Tooltip component for the bubble + caret.
 *
 * Props:
 *   icon      JSX                    — icon sized to match the size prop
 *   label     string                 — tooltip text and aria-label   default: ''
 *   size      'normal' | 'small'     — normal: 20px icon, Big tooltip, 8px gap
 *                                       small:  12px icon, Small tooltip, 4px gap
 *   onClick   function
 *   className string
 */

import Tooltip from './Tooltip'

export default function IconActionButton({ icon, label = '', size = 'normal', onClick, className = '' }) {
  const isSmall = size === 'small'

  return (
    <div className={`relative group inline-flex ${className}`}>

      {/* Tooltip — fades in above on hover */}
      <div className={`
        absolute left-1/2 -translate-x-1/2
        ${isSmall ? 'bottom-[calc(100%+4px)]' : 'bottom-[calc(100%+8px)]'}
        opacity-0 group-hover:opacity-100 transition-opacity
        pointer-events-none z-10 whitespace-nowrap
      `}>
        <Tooltip text={label} size={isSmall ? 'Small' : 'Big'} align="Center" />
      </div>

      {/* Button */}
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="flex items-center justify-center p-[4px] rounded-[4px] bg-transparent group-hover:bg-lime transition-colors"
      >
        <div className={`${isSmall ? 'size-[12px]' : 'size-[20px]'} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
      </button>

    </div>
  )
}
