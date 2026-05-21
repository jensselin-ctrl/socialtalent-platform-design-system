import { cloneElement } from 'react'

/**
 * Button — CTA component
 *
 * Props:
 *   variant     "primary" | "secondary"              default: "primary"
 *   alt         boolean — dark (ocean) colour scheme  default: false
 *   intent      "default" | "danger" | "ghost"       default: "default"
 *   size        "normal" | "small"                   default: "normal"
 *   iconLeft    ReactElement (icon component)
 *   iconRight   ReactElement (icon component)
 *   iconOnly    ReactElement (icon component, no label)
 *   ariaLabel   string — required when using iconOnly (WCAG 4.1.2)
 *   disabled    boolean
 *   onClick     function
 *   type        "button" | "submit" | "reset"        default: "button"
 *   className   string
 *
 * ⚠ WCAG note: white text on bg-leaf (primary hover) is ~3.1:1 — below 4.5:1 AA.
 *   Flagged for design review; colour unchanged to preserve design intent.
 */
export default function Button({
  children,
  variant = 'primary',
  alt = false,
  intent = 'default',
  size = 'normal',
  iconLeft,
  iconRight,
  iconOnly,
  ariaLabel,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
}) {
  const isIconOnly = Boolean(iconOnly)
  const iconSize = size === 'normal' ? 16 : 12

  const injectSize = (icon) =>
    icon ? cloneElement(icon, { size: iconSize }) : null

  // ── Base ──────────────────────────────────────────────────────────
  // `group/cta` is a named Tailwind group scope so icons inside the
  // button can opt into the button's hover state via
  // `group-hover/cta:…` modifiers without colliding with any unnamed
  // `group` used by surrounding markup.
  const base = [
    'group/cta inline-flex items-center justify-center rounded font-demibold whitespace-nowrap transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    disabled ? 'cursor-not-allowed' : 'cursor-pointer',
  ].join(' ')

  // ── Sizing ────────────────────────────────────────────────────────
  const sizeClasses = isIconOnly
    ? size === 'normal' ? 'p-[13px]' : 'p-[9px]'
    : size === 'normal'
      ? 'px-5 py-3 text-sm-strong gap-4'
      : 'px-4 py-2 text-xs-strong gap-3'

  // ── Colour / variant ─────────────────────────────────────────────
  // Visible strokes use `ring-1 ring-inset` (a 1px box-shadow drawn
  // INSIDE the box) instead of `border` so the stroke doesn't add to
  // the button's layout height. Net result: secondary / danger render
  // at the same 42px height as primary — matching Figma.
  let variantClasses
  if (disabled) {
    variantClasses = 'bg-black-10 text-black'
  } else if (intent === 'danger') {
    variantClasses = 'bg-white text-stop ring-1 ring-inset ring-stop hover:bg-frost'
  } else if (intent === 'ghost') {
    variantClasses = 'text-black hover:bg-pear'
  } else if (variant === 'primary') {
    variantClasses = alt
      ? 'bg-ocean text-white hover:bg-forest focus-visible:ring-white'
      : 'bg-emerald text-white hover:bg-leaf focus-visible:ring-white'
  } else {
    // secondary
    variantClasses = alt
      ? 'bg-white text-ocean ring-1 ring-inset ring-ocean hover:bg-pear'
      : 'bg-white text-emerald ring-1 ring-inset ring-emerald hover:bg-frost'
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={isIconOnly ? ariaLabel : undefined}
      className={`${base} ${sizeClasses} ${variantClasses} ${className}`.trim()}
    >
      {isIconOnly
        ? injectSize(iconOnly)
        : (
          <>
            {injectSize(iconLeft)}
            {children}
            {injectSize(iconRight)}
          </>
        )
      }
    </button>
  )
}
