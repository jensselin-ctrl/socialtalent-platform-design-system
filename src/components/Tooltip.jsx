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

  const caretJustify = align === 'Left' ? 'justify-start'
    : align === 'Right' ? 'justify-end'
    : 'justify-center'

  const caretPadding = align === 'Left' ? 'pl-[10px]'
    : align === 'Right' ? 'pr-[10px]'
    : ''

  return (
    <div className={`inline-flex flex-col pb-[10px] ${className}`}>
      {/* Bubble */}
      <div className={`bg-ocean rounded-[5px] ${isSmall ? 'px-3 py-2' : 'px-4 py-3'}`}>
        <p className={`text-white whitespace-nowrap m-0 leading-[14px] ${isSmall ? 'text-xxs font-medium' : 'text-xs font-medium'}`}>
          {text}
        </p>
      </div>
      {/* Caret */}
      <div className={`flex items-center ${caretJustify} ${caretPadding} mb-[-10px]`}>
        <div className="flex items-center justify-center size-[17px]">
          <div className="rotate-45 size-3 bg-ocean rounded-[2px]" />
        </div>
      </div>
    </div>
  )
}
