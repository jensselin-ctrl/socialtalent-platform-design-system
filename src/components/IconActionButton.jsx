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

  // The Tooltip component has pb-[10px] below its caret tip (transparent space).
  // Subtracting 10px from the gap aligns the visual caret tip exactly to spec:
  //   normal: 8px gap  → bottom-[calc(100%-2px)]   (8 - 10 = -2)
  //   small:  4px gap  → bottom-[calc(100%-6px)]   (4 - 10 = -6)

  return (
    <div className={`relative group inline-flex ${isSmall ? 'size-[20px]' : 'size-[28px]'} ${className}`}>

      {/* Tooltip — fades in above on hover */}
      <div className={`
        absolute left-1/2 -translate-x-1/2
        ${isSmall ? 'bottom-[calc(100%-6px)]' : 'bottom-[calc(100%-2px)]'}
        opacity-0 group-hover:opacity-100 transition-opacity
        pointer-events-none z-10 whitespace-nowrap
      `}>
        <Tooltip text={label} size={isSmall ? 'Small' : 'Big'} align="Center" />
      </div>

      {/* Button — 28×28 normal, 20×20 small */}
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className="size-full flex items-center justify-center p-[4px] rounded-[4px] bg-transparent group-hover:bg-lime transition-colors"
      >
        <div className={`${isSmall ? 'size-[12px]' : 'size-[20px]'} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
      </button>

    </div>
  )
}
