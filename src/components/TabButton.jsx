/**
 * TabButton — Navigation tab button
 *
 * Props:
 *   children    string — tab label
 *   size        "big" | "small"   default: "big"
 *   active      boolean — current/selected tab   default: false
 *   onClick     function
 *   buttonType  string   default: "button"
 *   className   string
 *
 * States (handled via CSS):
 *   default  → frost bg, black (big) / black-75 (small) text
 *   hover    → pistache bg, black text
 *   active   → forest bg, white text
 */

export default function TabButton({
  children,
  size = 'big',
  active = false,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const base = [
    'inline-flex items-center justify-center',
    'rounded-t-[5px] transition-colors cursor-pointer',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    // Size
    size === 'big'
      ? 'px-3 py-6 text-accent font-demibold'
      : 'px-[46px] py-4 w-[194px] text-sm-strong font-demibold',
    // State — active overrides hover
    active
      ? 'bg-forest text-white'
      : size === 'big'
        ? 'bg-frost hover:bg-pistache text-black'
        : 'bg-frost hover:bg-pistache text-black-75 hover:text-black',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={buttonType}
      onClick={onClick}
      aria-selected={active}
      className={base}
    >
      <span className="w-[140px] text-center">{children}</span>
    </button>
  )
}
