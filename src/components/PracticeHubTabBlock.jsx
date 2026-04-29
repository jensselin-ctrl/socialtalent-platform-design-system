import { useState } from 'react'

/**
 * PracticeHubTabBlock — 1280px Practice-page hub card (Figma node 16039-2549,
 * 3 variants: Recruiting / Hiring / Variant3). White card with an optional
 * Recruiting / Hiring tab row at the top (forest active pill + frost inactive
 * pill, 1px black underline spanning the inner 1216px column) followed by a
 * stack of `PracticeBlock`s for that tab.
 *
 * The 3 Figma variants collapse cleanly into composition:
 *   • "Recruiting" — `tabs={['Recruiting','Hiring']}` + `activeTab="Recruiting"`
 *   • "Hiring"    — same, `activeTab="Hiring"`
 *   • "Variant3"  — `tabs={null}` (no tab row, just stacked cards)
 *
 * Children are the stacked content rows — the parent maps its data into
 * `<PracticeBlock />` instances. This keeps the hub a thin shell and lets
 * different consumers (Practice page / curated playlists / etc.) swap the
 * row component for any future variant without touching this file.
 *
 * Tab pill geometry mirrors `RolesPanel` (194×50, forest active / frost
 * inactive, 24px gap, 1px black underline). It's inlined rather than
 * reusing `RolesPanel`'s helper because the geometry is duplicated across
 * Hire / Practice tab patterns and the local helper stays under ten lines.
 *
 * Usage:
 *   <PracticeHubTabBlock
 *     tabs={['Recruiting', 'Hiring']}
 *     activeTab={tab}
 *     onTabChange={setTab}
 *   >
 *     {currentItems.map((item) => (
 *       <PracticeBlock key={item.title} {...item} />
 *     ))}
 *   </PracticeHubTabBlock>
 *
 *   {/* No tabs (Variant3) *\/}
 *   <PracticeHubTabBlock>
 *     {items.map(...)}
 *   </PracticeHubTabBlock>
 */

function HubTab({ label, active, onClick }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex h-[50px] w-[194px] items-center justify-center overflow-hidden px-[46px] py-[16px] rounded-tl-[5px] rounded-tr-[5px] text-sm-strong font-demibold whitespace-nowrap transition-colors ${
        active ? 'bg-forest text-white' : 'bg-frost text-black-75 hover:bg-pistache hover:text-black'
      }`.trim()}
    >
      {label}
    </button>
  )
}

export default function PracticeHubTabBlock({
  tabs,
  activeTab,
  defaultActiveTab,
  onTabChange,
  width = 1280,
  className = '',
  children,
}) {
  const hasTabs = Array.isArray(tabs) && tabs.length > 0
  const isControlled = activeTab !== undefined
  const [internalTab, setInternalTab] = useState(
    defaultActiveTab ?? (hasTabs ? tabs[0] : null),
  )
  const current = isControlled ? activeTab : internalTab

  const handleTabClick = (tab) => {
    if (!isControlled) setInternalTab(tab)
    onTabChange?.(tab)
  }

  return (
    <div
      className={`bg-white rounded-[20px] flex flex-col gap-[24px] items-start p-[32px] ${className}`.trim()}
      style={{ width }}
    >
      {hasTabs && (
        <div role="tablist" className="flex flex-col items-start w-full">
          <div className="flex gap-[24px] items-start">
            {tabs.map((label) => (
              <HubTab
                key={label}
                label={label}
                active={label === current}
                onClick={() => handleTabClick(label)}
              />
            ))}
          </div>
          {/* 1px black underline spanning the full inner column */}
          <div className="h-px bg-black w-full" />
        </div>
      )}
      {children}
    </div>
  )
}
