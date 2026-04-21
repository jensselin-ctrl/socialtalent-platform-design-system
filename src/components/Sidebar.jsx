/**
 * Sidebar — Titled vertical navigation column
 *
 * Figma node 5419-9024 ("My Settings side bar"). The generic shell —
 * 302px-wide column with a right divider, a 24px `text-h3` heading at
 * the top, and a 276px-wide stack of rows underneath with a 16px gap.
 *
 * This is a thin container — compose the nav body by passing any
 * combination of `SidebarOption` and `SidebarSection` components as
 * children. Selection/open state is owned by the parent.
 *
 * Props
 *   title     string    — heading text (24px DemiBold). Ignored when
 *                           `header` is supplied.
 *   header    ReactNode — custom top-of-column element (e.g. a back
 *                           button). Takes precedence over `title`.
 *                           Use this for action-flow sidebars (e.g. the
 *                           bulk-actions sidebar, Figma 8977-2286) where
 *                           the column has no textual heading.
 *   gap       number    — vertical gap in px between the header slot
 *                           and the nav list. Default 24 (My Settings);
 *                           the bulk-actions sidebar uses 40.
 *   children  ReactNode — option rows (typically `SidebarOption` and
 *                           `SidebarSection` instances)
 *   className string    — forwarded to the outer column; use this to
 *                           override height (`h-screen`, `h-[900px]`…)
 *
 * Usage
 *   <Sidebar title="My Settings" className="h-[900px]">
 *     <SidebarOption label="Account"           icon={<UserIcon size={16} />} />
 *     <SidebarOption label="Learning experience" icon={<AchievementIcon size={16} />} />
 *     <SidebarOption label="Password"          icon={<LockIcon size={16} />} />
 *     <SidebarOption label="Geography"         icon={<GlobeIcon size={16} />} />
 *     <SidebarSection
 *       label="Notifications"
 *       icon={<NotificationsIcon size={16} />}
 *       open={open}
 *       onToggle={() => setOpen(o => !o)}
 *       items={...}
 *       selectedId={sel}
 *       onSelect={setSel}
 *     />
 *   </Sidebar>
 */

export default function Sidebar({
  title,
  header,
  gap = 24,
  children,
  className = '',
}) {
  const topSlot = header ?? (title ? (
    <h2 className="text-h3 font-demibold text-black leading-[29.3px]">
      {title}
    </h2>
  ) : null)

  return (
    <aside
      // Right 1px divider (Figma: "Divider line" at 100% left of card).
      // `border-black-10` = #E2E2E2 per Figma tokens.
      className={[
        'w-[302px] shrink-0',
        'border-r border-black-10',
        // Figma header anchored at ~40px from top; 13px side padding
        // centres the 276px inner column inside the 302px shell.
        'pt-[40px] px-[13px] pb-[40px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div
        className="flex flex-col items-start"
        style={{ gap: `${gap}px` }}
      >
        {topSlot}

        {/* Nav rows — 276px wide, 16px gap between rows */}
        <nav
          aria-label={typeof title === 'string' ? title : undefined}
          className="flex flex-col gap-[16px] items-start w-[276px]"
        >
          {children}
        </nav>
      </div>
    </aside>
  )
}
