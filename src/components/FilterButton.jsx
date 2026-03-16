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
    'px-4 py-1 rounded-[12.5px] border border-solid',
    'transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    active
      ? 'bg-black border-black text-white text-sm font-demibold'
      : 'bg-transparent border-black text-black text-sm font-regular hover:bg-pistache hover:border-pistache',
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
