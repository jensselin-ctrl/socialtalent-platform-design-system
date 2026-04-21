/**
 * NavBlock — Horizontal row of NavbarItem nav entries
 *
 * Figma node 16008-11774. Composes multiple `NavbarItem` rows into the
 * top-navigation strip. Two gap scales cover the four Figma variants:
 *
 *   • variant="primary"   — 40px gap (also covers "learning only" and
 *                           "learning only hire enabled" — those are
 *                           just different item lists, not a different
 *                           visual rhythm)
 *   • variant="secondary" — 12px gap, used for the dropdown-heavy
 *                           secondary nav (Admin / Me / Help)
 *
 * The `items` prop accepts the same props as `NavbarItem` (`label`,
 * `icon`, `showIcon`, `dropdown`, `current`, `onClick`, plus an `id`
 * for keying and controlled-selection logic). Alternatively, pass
 * custom JSX via `children` and position it however you want.
 *
 * Props
 *   variant   "primary" | "secondary"   default: "primary"
 *   items     NavItem[]                 — data-driven rows:
 *                                         { id, label, icon?, showIcon?,
 *                                           dropdown?, current?, onClick? }
 *   gap       number                    — override the variant-derived
 *                                         gap (px). Optional.
 *   children  ReactNode                 — rendered instead of `items`
 *                                         when supplied
 *   className string                    — forwarded to the outer <nav>
 *
 * Usage
 *   // Primary (icons, no dropdowns, one current)
 *   <NavBlock items={[
 *     { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,      current: true },
 *     { id: 'hire',     label: 'Hire',     icon: <UserIcon size={16} /> },
 *     { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
 *     { id: 'learn',    label: 'Learn',    icon: <AchievementIcon size={16} /> },
 *   ]} />
 *
 *   // Secondary (dropdowns, no icons)
 *   <NavBlock variant="secondary" items={[
 *     { id: 'admin', label: 'Admin', showIcon: false, dropdown: true },
 *     { id: 'me',    label: 'Me',    showIcon: false, dropdown: true },
 *     { id: 'help',  label: 'Help',  showIcon: false, dropdown: true },
 *   ]} />
 */

import NavbarItem from './NavbarItem'

export default function NavBlock({
  variant = 'primary',
  items = [],
  gap,
  children,
  className = '',
  ariaLabel = 'Primary',
}) {
  const resolvedGap = gap ?? (variant === 'secondary' ? 12 : 40)

  return (
    <nav
      aria-label={ariaLabel}
      className={[
        'inline-flex items-center',
        className,
      ].filter(Boolean).join(' ')}
      style={{ gap: `${resolvedGap}px` }}
    >
      {children ?? items.map(({ id, label, ...rest }) => (
        <NavbarItem key={id ?? label} label={label} {...rest} />
      ))}
    </nav>
  )
}
