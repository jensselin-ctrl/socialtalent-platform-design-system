/**
 * FilterButton — Pill-shaped filter/chip button
 *
 * Props:
 *   children    string — label
 *   active      boolean — filled black state   default: false
 *   onClick     function
 *   buttonType  string   default: "button"
 *   className   string
 *
 * States:
 *   default  → transparent bg, black border, black regular text
 *   hover    → pistache bg + border, black regular text
 *   active   → black bg + border, white demibold text
 */

export default function FilterButton({
  children,
  active = false,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const base = [
    'inline-flex items-center cursor-pointer',
    // Stroke drawn inside via ring so it doesn't add to layout height
    'px-4 py-1 rounded-[12.5px] ring-1 ring-inset',
    'transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    active
      ? 'bg-black ring-black text-white text-sm font-demibold'
      : 'bg-transparent ring-black text-black text-sm font-regular hover:bg-pistache hover:ring-pistache',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={buttonType}
      onClick={onClick}
      aria-pressed={active}
      className={base}
    >
      {children}
    </button>
  )
}
