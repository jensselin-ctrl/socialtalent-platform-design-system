/**
 * SidebarSection — Expandable sidebar group (open dropdown option)
 *
 * Figma node 10056-22405. A 276px-wide pastel container that groups a
 * dropdown `SidebarOption` header with a list of child `SidebarSubOption`
 * rows. When `open` is `false` the section collapses and renders just
 * the (unstyled) SidebarOption header — effectively the same as using
 * `SidebarOption` directly.
 *
 * Composition: parent controls `open` state. Pass the child rows either
 * via the `items` prop (for data-driven cases) or via `children` (for
 * fully custom rows, e.g. when sub-rows should link to different types
 * of content).
 *
 * Props
 *   label       string     — header row label (forwards to SidebarOption)
 *   icon        ReactNode  — header leading icon
 *   open        boolean    — controlled open state            default: false
 *   onToggle    function   — header click (parent toggles `open`)
 *   items       Item[]     — { id, label, icon, onClick? }
 *                            A sub-row is rendered for each item. The
 *                            row matching `selectedId` gets the ocean
 *                            selected style.
 *   selectedId  string     — id of the currently-selected sub-row
 *   onSelect    function   — `(id) => void` called when a sub-row is clicked
 *   children    ReactNode  — rendered instead of `items` when supplied,
 *                            giving callers full control over the list
 *   className   string
 *
 * Usage
 *   const [open, setOpen] = useState(true)
 *   const [sel,  setSel]  = useState('brand')
 *   <SidebarSection
 *     label="Platform customization"
 *     icon={<FilterIcon size={16} />}
 *     open={open}
 *     onToggle={() => setOpen(o => !o)}
 *     items={[
 *       { id: 'brand',   label: 'Custom Branding',         icon: <EditPencilIcon size={16} /> },
 *       { id: 'email',   label: 'Customise welcome email', icon: <EmailIcon size={16} /> },
 *       { id: 'ai',      label: 'AI Assistant',            icon: <AiPoweredIcon size={16} /> },
 *     ]}
 *     selectedId={sel}
 *     onSelect={setSel}
 *   />
 */

import SidebarOption from './SidebarOption'
import SidebarSubOption from './SidebarSubOption'

export default function SidebarSection({
  label,
  icon,
  open = false,
  onToggle,
  items = [],
  selectedId,
  onSelect,
  children,
  className = '',
}) {
  // When open, the whole section shares a pastel background so the
  // header rounds into the list visually. When closed we render just
  // the plain SidebarOption so collapsed/expanded toggling doesn't
  // change widths or surrounding chrome.
  if (!open) {
    return (
      <SidebarOption
        label={label}
        icon={icon}
        dropdown
        open={false}
        onClick={onToggle}
        className={className}
      />
    )
  }

  return (
    <div
      className={[
        'w-[276px] bg-pastel rounded-[4px] pb-[16px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Header — uses SidebarOption in open state (chevron up, no bg
          override since the outer section already provides pastel) */}
      <SidebarOption
        label={label}
        icon={icon}
        dropdown
        open
        onClick={onToggle}
        // Transparent bg + no hover flash so the pastel parent shows
        // through — the header stays visually tied to the group.
        noHover
      />

      {/* Sub-row list — 8px gap, 16px horizontal padding inside the
          pastel container (rows themselves use px-[20px] py-[12px]) */}
      <div className="flex flex-col gap-[8px] items-start w-full px-[16px]">
        {children ?? items.map((item) => (
          <SidebarSubOption
            key={item.id ?? item.label}
            label={item.label}
            icon={item.icon}
            selected={selectedId !== undefined && (item.id ?? item.label) === selectedId}
            onClick={() => {
              item.onClick?.()
              onSelect?.(item.id ?? item.label)
            }}
          />
        ))}
      </div>
    </div>
  )
}
