/**
 * PlayerTabs — Player-page tab row (Figma node 927-4316).
 *
 * 1280px row of 194×50 top-rounded tabs separated by 24px, with a 1px
 * black bottom line that spans the full width below them. Composes the
 * existing `TabButton` (size="small") so all tab styling — frost
 * default / pistache hover / forest+white active — stays in sync with
 * the rest of the design system.
 *
 * Props:
 *   tabs        string[] | { label, value }[]   tab labels (or {label,value} pairs)
 *   activeTab   string                          currently active tab value/label
 *   onTabChange function(tab)                   fired with the chosen tab
 *   width       number — default 1280           outer width (matches Figma frame)
 *   className   string                          applied to the outer wrapper
 */

import TabButton from './TabButton'

export default function PlayerTabs({
  tabs = ['Team Comments', 'Transcript', 'Resources'],
  activeTab,
  onTabChange,
  width = 1280,
  className = '',
}) {
  // Normalise tabs to { label, value } objects so callers can pass
  // either ['A', 'B'] or [{ label, value }] without ceremony.
  const items = tabs.map((t) =>
    typeof t === 'string' ? { label: t, value: t } : t,
  )
  const active = activeTab ?? items[0]?.value

  return (
    <div
      role="tablist"
      className={`relative ${className}`}
      style={{ width }}
    >
      <div className="flex gap-[24px] items-end">
        {items.map((t) => (
          <TabButton
            key={t.value}
            size="small"
            active={t.value === active}
            onClick={() => onTabChange?.(t.value)}
            className="w-[194px] h-[50px] overflow-hidden"
          >
            {t.label}
          </TabButton>
        ))}
      </div>

      {/* 1px black baseline below the tabs spanning the full width */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-px bg-black"
      />
    </div>
  )
}
