/**
 * SidebarSubOption — Child row inside an open `SidebarSection`
 *
 * Figma node 10056-22405 (open state of a Platform customization group).
 * Full-width row with a 16px leading icon and a 12px Regular label.
 *
 *   • default   transparent bg, black text
 *   • hover     frost bg, black text (CSS-only)
 *   • selected  ocean bg, white text
 *
 * Props
 *   label     string    — row label
 *   icon      ReactNode — 16px leading icon. Inherits `currentColor`
 *                          so it flips to white when selected
 *   selected  boolean   — ocean bg + white label/icon   default: false
 *   onClick   function
 *   className string
 */

export default function SidebarSubOption({
  label,
  icon,
  selected = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected || undefined}
      className={[
        'flex items-center gap-[16px] w-full text-left',
        'rounded-[4px] px-[20px] py-[12px] transition-colors',
        selected
          ? 'bg-ocean text-white'
          : 'bg-transparent text-black hover:bg-frost',
      ].filter(Boolean).join(' ')}
    >
      {icon && (
        <span className="shrink-0 size-[16px] flex items-center justify-center">
          {icon}
        </span>
      )}
      <span className="text-xs font-regular leading-[14px] whitespace-nowrap">
        {label}
      </span>
    </button>
  )
}
