/**
 * Tooltip — Dark tooltip bubble with a downward caret
 *
 * Props:
 *   text      string   — tooltip content                    default: 'Tooltip text'
 *   size      string   — 'Big' | 'Small'                    default: 'Big'
 *   align     string   — 'Center' | 'Left' | 'Right'        default: 'Center'
 *   className string
 */

export default function Tooltip({ text = 'Tooltip text', size = 'Big', align = 'Center', className = '' }) {
  const isSmall = size === 'Small'

  const containerAlign = align === 'Left' ? 'items-start'
    : align === 'Right' ? 'items-end'
    : 'items-center'

  // Caret row padding: keeps the diamond inset from the edge for Left/Right
  const caretPadding = isSmall ? 'px-[8px]' : 'px-[10px]'

  return (
    <div className={`flex flex-col ${containerAlign} pb-[10px] relative ${className}`}>
      {/* Bubble — mb-[-10px] pulls caret row up so it overlaps the bubble bottom */}
      <div className={`bg-ocean rounded-[5px] mb-[-10px] relative z-10 shrink-0 ${isSmall ? 'px-3 py-2' : 'px-4 py-3'}`}>
        <p className={`text-white whitespace-nowrap m-0 leading-[14px] ${isSmall ? 'text-xxs font-medium' : 'text-xs font-medium'}`}>
          {text}
        </p>
      </div>
      {/* Caret row — sits 10px behind the bubble bottom, diamond tip pokes out */}
      <div className={`flex items-center shrink-0 ${caretPadding}`}>
        <div className="flex items-center justify-center size-[17px]">
          <div className="rotate-45 size-3 bg-ocean rounded-[2px]" />
        </div>
      </div>
    </div>
  )
}
