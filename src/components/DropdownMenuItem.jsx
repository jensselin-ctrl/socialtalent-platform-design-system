/**
 * DropdownMenuItem — Dropdown menu item
 *
 * Simple text item for dropdown menus. Three visual states:
 *   - default   → frost bg, black text
 *   - hover     → emerald bg, white text (CSS hover)
 *   - selected  → ocean bg, white text
 *
 * Props:
 *   label      string   — item text                                        default: ''
 *   selected   boolean  — whether the item is selected                     default: false
 *   onClick    function — click handler
 *   className  string
 */

export default function DropdownMenuItem({
  label = '',
  selected = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'px-[9px] py-[13px] rounded-[2px]',
        'text-xs font-demibold leading-[14px] whitespace-nowrap text-left',
        'transition-colors',
        selected
          ? 'bg-ocean text-white'
          : 'bg-frost text-black hover:bg-emerald hover:text-white',
        className,
      ].filter(Boolean).join(' ')}
    >
      {label}
    </button>
  )
}
