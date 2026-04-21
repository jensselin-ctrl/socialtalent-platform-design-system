/**
 * SidebarOption — Menu row for the app sidebar
 *
 * Figma node 4799-3366. Two shape variants ("menu" and "aiChat") covering
 * four layout permutations across three states (default / hover / selected):
 *
 *   • variant="menu"    — 276px wide, p-[16px], 16px icon + 14px DemiBold
 *                         label. Optional dropdown chevron on the right.
 *   • variant="aiChat"  — 240px wide, px-[16px] py-[12px], 12px Regular
 *                         label (no leading icon). Optional trailing
 *                         action icon (delete / add).
 *
 * State colouring (both variants):
 *   • default   transparent
 *   • hover     frost (#EBF5EB)  — applied via CSS `hover:`
 *   • selected  pastel (#C2F4C4)
 *
 * Props
 *   label       string    — row label. Default: "Organisation"
 *   icon        ReactNode — leading icon (only used for variant="menu").
 *                           Default: <OrganisationIcon size={16} />
 *   variant     "menu" | "aiChat"            default: "menu"
 *   dropdown    boolean    — show the 13px chevron on the right
 *                             (only applies to variant="menu")   default: false
 *   open        boolean    — when `dropdown` is true, flips the chevron
 *                             up (expanded) vs. down (collapsed). Used
 *                             inside `SidebarSection`.            default: false
 *   action      "none" | "delete" | "add"    default: "none"
 *                            aiChat-only. Adds a 16px trailing icon:
 *                             • delete → <EraseIcon />
 *                             • add    → <AddIcon />
 *                            Matches Figma's "AI chat" + "new chat" states.
 *   selected    boolean    — render the pastel "selected" background
 *   noHover     boolean    — suppress the default frost hover colour.
 *                             Used by `SidebarSection` so the header
 *                             row doesn't flash frost over the section's
 *                             pastel background.                 default: false
 *   onClick     function
 *   ariaLabel   string     — defaults to `label`
 *   className   string
 *
 * Usage
 *   <SidebarOption label="Organisation" dropdown />
 *   <SidebarOption label="Organisation" selected />
 *   <SidebarOption variant="aiChat" label="Organisation" action="delete" />
 *   <SidebarOption variant="aiChat" label="New chat"     action="add" selected />
 */

import { OrganisationIcon, EraseIcon, AddIcon, DropdownArrowDownIcon, DropdownArrowUpIcon } from '../Icons'

export default function SidebarOption({
  label = 'Organisation',
  icon,
  variant = 'menu',
  dropdown = false,
  open = false,
  action = 'none',
  selected = false,
  noHover = false,
  onClick,
  ariaLabel,
  className = '',
}) {
  const isAiChat = variant === 'aiChat'

  // Width + padding differ by variant.
  const sizing = isAiChat
    ? 'w-[240px] px-[16px] py-[12px]'
    : 'w-[276px] p-[16px]'

  // Background: selected wins (pastel), otherwise transparent → frost on hover.
  const bgClasses = selected
    ? 'bg-pastel'
    : noHover
      ? 'bg-transparent'
      : 'bg-transparent hover:bg-frost'

  const resolvedIcon = icon ?? <OrganisationIcon size={16} className="text-black" />

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      aria-pressed={selected || undefined}
      className={[
        'flex items-center justify-between',
        'rounded-[4px] transition-colors text-left',
        sizing,
        bgClasses,
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Leading slot — icon+label (menu) or just label (aiChat) */}
      {isAiChat ? (
        <span className="text-xs font-regular text-black leading-[14px] max-w-[174px] whitespace-nowrap truncate">
          {label}
        </span>
      ) : (
        <span className="flex items-center gap-[16px]">
          <span className="shrink-0 size-[16px] flex items-center justify-center">
            {resolvedIcon}
          </span>
          <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
            {label}
          </span>
        </span>
      )}

      {/* Trailing slot */}
      {!isAiChat && dropdown && (
        open
          ? <DropdownArrowUpIcon size={13} className="shrink-0 text-black" />
          : <DropdownArrowDownIcon size={13} className="shrink-0 text-black" />
      )}
      {isAiChat && action === 'delete' && (
        <EraseIcon size={16} className="shrink-0 text-black" />
      )}
      {isAiChat && action === 'add' && (
        <AddIcon size={16} className="shrink-0 text-black" />
      )}
    </button>
  )
}
