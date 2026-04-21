/**
 * NavbarDropdown — Dropdown panel opened from the top nav
 *
 * Figma node 11230-4898. White card that opens below a secondary-nav
 * item (Me / Admin / Help) and lists grouped `NavbarDropdownItem`
 * rows. Four Figma variants — all assembled via slot composition
 * rather than a `variant` prop:
 *
 *   • Default        → `user` block as header, columned body
 *   • Switch account → `user` + `cta` header, columned body
 *   • Admin dropdown → `title` header ("Admin settings"), stacked body
 *   • Help           → `title` header ("How can we help?"), stacked body
 *
 * The shell renders the white card, shadow, and the optional header.
 * Everything below the header is the `children` slot — compose it
 * with `NavbarDropdown.Section` + `NavbarDropdownItem` rows (or any
 * custom JSX) for pixel-perfect control of the body layout.
 *
 * Props
 *   user      { initials?, name, subtitle, src?, alt? }
 *             — renders the 40px avatar + name + subtitle header row
 *               (Default + Switch account variants). Pass `src` to
 *               render a photo; otherwise falls back to initials.
 *   title     string
 *             — renders a 12px Medium `text-black-75` header label
 *               (Admin + Help variants). Ignored when `user` is set.
 *   cta       { label, icon?, onClick? } | ReactNode
 *             — optional trailing action rendered to the right of
 *               the user header (Switch account variant).
 *               Pass a plain object for the default compact CTA,
 *               or a ReactNode for a custom element.
 *   headerGap number, default: 37
 *             — vertical gap in px between the header row and the
 *               body content. Figma uses 37 for Default/Switch
 *               account; pass `12` for Admin/Help (header sits
 *               directly above stacked items).
 *   children  ReactNode — body content. Use `NavbarDropdown.Section`
 *                         to render a labelled group of items.
 *   className string
 *
 * Sub-components
 *   NavbarDropdown.Section — labelled column: small 12px Medium
 *                             label above a stack of children.
 *
 * Usage
 *   // Default — Me dropdown
 *   <NavbarDropdown
 *     user={{ initials: 'SD', name: 'Shannon Davids', subtitle: 'SocialTalent - Product' }}
 *   >
 *     <div className="flex gap-[24px] w-full items-start">
 *       <NavbarDropdown.Section label="Learning" className="w-[302px]">
 *         <NavbarDropdownItem icon={<LearningPathIcon size={20} />} label="My assigned learning" />
 *         …
 *       </NavbarDropdown.Section>
 *       <div className="flex flex-col gap-[40px]">
 *         <NavbarDropdown.Section label="What’s new">
 *           <NavbarDropdownItem icon={<NotificationsIcon size={20} />} label="Notifications" notifications={1} />
 *           …
 *         </NavbarDropdown.Section>
 *         <NavbarDropdown.Section label="Settings">
 *           <NavbarDropdownItem icon={<MySettingsIcon size={20} />} label="My settings" />
 *           <NavbarDropdownItem icon={<LogOutIcon size={20} />}     label="Log out" />
 *         </NavbarDropdown.Section>
 *       </div>
 *     </div>
 *   </NavbarDropdown>
 *
 *   // Switch account — same as Default with trailing CTA
 *   <NavbarDropdown user={user} cta={{ label: 'Switch account', icon: <AlterCompanyIcon size={12} /> }} />
 *
 *   // Admin / Help — text header + stacked items
 *   <NavbarDropdown title="Admin settings" headerGap={12}>
 *     <div className="flex flex-col w-[300px]">
 *       <NavbarDropdownItem icon={<InsightsIcon size={20} />} label="Insights" />
 *       …
 *     </div>
 *   </NavbarDropdown>
 */

import Avatar from './Avatar'

function Section({ label, children, className = '' }) {
  return (
    <div className={['flex flex-col gap-[12px] items-start', className].filter(Boolean).join(' ')}>
      <p className="text-xs font-medium text-black-75 leading-[14px] whitespace-nowrap">
        {label}
      </p>
      <div className="flex flex-col items-start w-full">
        {children}
      </div>
    </div>
  )
}

function renderCta(cta) {
  if (!cta) return null
  // Custom node passthrough
  if (typeof cta === 'object' && !('label' in cta) && !('icon' in cta)) {
    return cta
  }
  const { label, icon, onClick } = cta
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-[12px] px-[16px] py-[8px] rounded-[4px] hover:bg-frost transition-colors"
    >
      <span className="text-xs-strong font-demibold text-black leading-[14px] whitespace-nowrap">
        {label}
      </span>
      {icon && (
        <span className="shrink-0 size-[12px] flex items-center justify-center text-black">
          {icon}
        </span>
      )}
    </button>
  )
}

function NavbarDropdown({
  user,
  title,
  cta,
  headerGap = 37,
  children,
  className = '',
}) {
  const hasUserHeader = Boolean(user)
  const hasTitleHeader = Boolean(title) && !hasUserHeader

  return (
    <div
      className={[
        'bg-white rounded-[10px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        'px-[32px] py-[24px]',
        'inline-flex flex-col items-start',
        className,
      ].filter(Boolean).join(' ')}
      style={{ gap: `${headerGap}px` }}
    >
      {hasUserHeader && (
        <div className="flex items-center justify-between gap-[16px] w-full">
          <div className="flex items-center gap-[16px]">
            <Avatar
              variant={user.src ? 'photo-chat' : 'big'}
              initials={user.initials ?? 'SD'}
              src={user.src}
              alt={user.alt ?? user.name ?? ''}
            />
            <div className="flex flex-col items-start">
              <p className="text-sm-strong font-demibold text-black leading-[18px]">
                {user.name}
              </p>
              {user.subtitle && (
                <p className="text-xs font-regular text-black leading-[14px] mt-[2px]">
                  {user.subtitle}
                </p>
              )}
            </div>
          </div>
          {renderCta(cta)}
        </div>
      )}

      {hasTitleHeader && (
        <p className="text-xs font-medium text-black-75 leading-[14px] whitespace-nowrap">
          {title}
        </p>
      )}

      {children}
    </div>
  )
}

NavbarDropdown.Section = Section

export default NavbarDropdown
