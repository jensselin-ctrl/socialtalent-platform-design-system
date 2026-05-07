/**
 * Tooltip — Dark tooltip bubble with a downward caret
 *
 * Props:
 *   text      string   — tooltip content                    default: 'Tooltip text'
 *   size      string   — 'Big' | 'Small'                    default: 'Big'
 *   align     string   — 'Center' | 'Left' | 'Right'        default: 'Center'
 *   darkMode  boolean  — when true, swaps the bubble palette to the
 *                        dark-mode interview-assistant theme (Figma
 *                        node 16974-37463): lime bubble + black text.
 *                        Default ocean + white otherwise.
 *                        default: false
 *   className string
 */

export default function Tooltip({
  text = 'Tooltip text',
  size = 'Big',
  align = 'Center',
  darkMode = false,
  className = '',
}) {
  const isSmall = size === 'Small'

  const containerAlign = align === 'Left' ? 'items-start'
    : align === 'Right' ? 'items-end'
    : 'items-center'

  // Caret row padding: keeps the diamond inset from the edge for Left/Right
  const caretPadding = isSmall ? 'px-[8px]' : 'px-[10px]'

  // Palette swap (Figma node 16974-37463 "Tooltip / dark"). Same
  // shape — bubble + caret rotate together; only the colours change.
  const bubbleBg = darkMode ? 'bg-lime' : 'bg-ocean'
  const bubbleText = darkMode ? 'text-black' : 'text-white'

  return (
    <div className={`flex flex-col ${containerAlign} pb-[10px] relative ${className}`}>
      {/* Bubble — mb-[-10px] pulls caret row up so it overlaps the bubble bottom.
          Figma spec (node 628-462): max-width caps at 340px Big / 280px Small,
          and text wraps at that width.
          `w-max` makes the bubble size to its text's unwrapped natural width;
          `max-w-*` then caps it — so short labels hug their text on one line
          and long text wraps at the 340/280 cap instead of collapsing to the
          narrowest word (which happens in absolute-positioned parents). */}
      <div className={`${bubbleBg} rounded-[5px] mb-[-10px] relative z-10 shrink-0 w-max ${isSmall ? 'px-3 py-2 max-w-[280px]' : 'px-4 py-3 max-w-[340px]'}`}>
        <p className={`m-0 leading-[14px] whitespace-pre-line ${bubbleText} ${isSmall ? 'text-xxs font-medium' : 'text-xs font-medium'}`}>
          {text}
        </p>
      </div>
      {/* Caret row — sits 10px behind the bubble bottom, diamond tip pokes out */}
      <div className={`flex items-center shrink-0 ${caretPadding}`}>
        <div className="flex items-center justify-center size-[17px]">
          <div className={`rotate-45 size-3 rounded-[2px] ${bubbleBg}`} />
        </div>
      </div>
    </div>
  )
}
