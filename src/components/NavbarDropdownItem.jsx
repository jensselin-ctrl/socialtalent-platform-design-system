/**
 * NavbarDropdownItem — Row inside a top-nav dropdown panel
 *
 * Figma node 7577-21441. Compact row used inside the dropdown panels
 * that open below the secondary nav (Admin / Me / Help). Optional 20px
 * leading icon, 14px DemiBold label, optional trailing 16px lime
 * notification badge.
 *
 * Two states:
 *   • default → `bg-white`
 *   • hover   → `bg-frost` (#EBF5EB) — CSS `hover:`
 *
 * Row width in Figma: 20px horizontal padding + content column that
 * flexes between 224px (with icon) and 260px (without). Width is
 * driven by the parent dropdown panel — the component itself just
 * sets the padding + label widths so short labels don't collapse
 * the row before it reaches the panel's edge.
 *
 * Props
 *   label         string        default: "Text goes here"
 *   icon          ReactNode     — optional 20px leading icon
 *   notifications number        — optional trailing `AlertBadge` count.
 *                                  Omit (or pass `0`) to hide the badge.
 *                                  Values > 9 render as "9+" via
 *                                  `AlertBadge`.
 *   onClick       function
 *   ariaLabel     string        defaults to `label`
 *   className     string
 *
 * Usage
 *   <NavbarDropdownItem icon={<ReportsIcon size={20} />} label="Reports" />
 *   <NavbarDropdownItem label="Billing" />
 *   <NavbarDropdownItem
 *     icon={<ReportsIcon size={20} />}
 *     label="Reports"
 *     notifications={1}
 *   />
 */

import AlertBadge from './AlertBadge'

export default function NavbarDropdownItem({
  label = 'Text goes here',
  icon,
  notifications = 0,
  onClick,
  ariaLabel,
  className = '',
}) {
  const hasIcon = Boolean(icon)
  const hasNotifications = notifications > 0

  // Match the Figma content column widths. When a notification is
  // shown, the label hugs (`whitespace-nowrap`) so the badge hangs
  // naturally at the end. Otherwise the label occupies a fixed
  // column (260px without icon, 224px with icon) so rows in the
  // same panel line up vertically.
  const labelClass = hasNotifications
    ? 'whitespace-nowrap'
    : hasIcon
      ? 'w-[224px]'
      : 'w-[260px]'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      className={[
        'flex items-center gap-[16px]',
        'px-[20px] py-[12px] rounded-[10px]',
        'bg-white hover:bg-frost transition-colors',
        'text-left',
        className,
      ].filter(Boolean).join(' ')}
    >
      {hasIcon && (
        <span className="shrink-0 size-[20px] flex items-center justify-center text-black">
          {icon}
        </span>
      )}

      <span
        className={[
          'text-sm-strong font-demibold text-black leading-[18px]',
          labelClass,
        ].join(' ')}
      >
        {label}
      </span>

      {hasNotifications && (
        <AlertBadge count={notifications} className="shrink-0" />
      )}
    </button>
  )
}
