/**
 * AiChatSidebar — AI interaction history sidebar
 *
 * Figma node 11155-2244 ("Sidebar AI interaction"). 273px-wide column
 * with a right divider that lists the user's AI chat history. A top
 * "New chat" row starts every instance; saved conversations are then
 * grouped by recency (Previous 7 Days / Previous 30 Days / January /
 * 2024 etc.) with a small 10px DemiBold header above each group.
 *
 * The component owns nothing beyond scroll state — selection and the
 * data model live in the parent. When the chat list overflows the
 * available height, the platform `Scrollbar` fades in on the right
 * (same overlay pattern as `TextInput` textarea / `InterviewCandidate
 * Block` search).
 *
 * Row rendering reuses `SidebarOption variant="aiChat"` so the visual
 * matrix (default / hover / selected) stays aligned with the rest of
 * the sidebar family.
 *
 * Props
 *   newChatLabel  string                default: "New chat"
 *   onNewChat     function              — clicked on the top "New chat" row
 *   groups        Group[]               — dated groupings
 *                                         { label, items: [{ id, label, onClick? }] }
 *                                         Omit / pass [] for the "Start" variant.
 *   selectedId    string                — highlights a matching item
 *   onSelect      function              — `(id) => void`
 *   onDelete      function              — `(id) => void` fires when a chat
 *                                         row's hover-reveal trash icon is
 *                                         clicked. Omit to hide the delete
 *                                         affordance entirely.
 *   className     string                — forwarded to the outer <aside>.
 *                                         Use this to set height — e.g.
 *                                         `h-screen`, `h-[829px]`, etc.
 *
 * The "New chat" row uses `SidebarOption action="add"` and each saved
 * chat uses `action="delete"` — both icons are hidden at rest and fade
 * in on hover (or stay visible when the row is selected), matching the
 * Figma aiChat interaction matrix.
 *
 * Figma variants covered:
 *   • Start                        — `groups = []`
 *   • First chat saved             — `groups = [{ label: "Previous 7 Days", items: [one item] }]`
 *   • Long list history with scroll — multiple grouped sections, content
 *                                     overflows and the Scrollbar overlay appears
 *
 * Usage
 *   const [selected, setSelected] = useState(null)
 *   <AiChatSidebar
 *     onNewChat={() => startNewChat()}
 *     groups={[
 *       { label: 'Previous 7 Days',  items: recentChats },
 *       { label: 'Previous 30 Days', items: olderChats },
 *       { label: 'January',          items: janChats },
 *       { label: '2024',             items: lastYearChats },
 *     ]}
 *     selectedId={selected}
 *     onSelect={setSelected}
 *     className="h-[829px]"
 *   />
 */

import { useRef, useState, useEffect, useCallback } from 'react'
import SidebarOption from './SidebarOption'
import Scrollbar from './Scrollbar'

export default function AiChatSidebar({
  newChatLabel = 'New chat',
  onNewChat,
  groups = [],
  selectedId,
  onSelect,
  onDelete,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ thumbRatio: 1, progress: 0 })
  const [overflows, setOverflows] = useState(false)

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflow = scrollHeight > clientHeight + 1 // +1 for sub-pixel rounding
    setOverflows(overflow)
    if (!overflow) {
      setScrollState({ thumbRatio: 1, progress: 0 })
      return
    }
    setScrollState({
      thumbRatio: clientHeight / scrollHeight,
      progress: scrollTop / (scrollHeight - clientHeight),
    })
  }, [])

  // Recompute whenever content shape changes.
  useEffect(() => {
    updateScroll()
  }, [updateScroll, groups])

  return (
    <aside
      aria-label="Chat history"
      className={[
        // 273px wide — narrower than the generic 302px `Sidebar` shell.
        // Right 1px divider matches the other sidebars in the family.
        'w-[273px] shrink-0 border-r border-black-10 relative',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Scrollable chat list. Content column is 240px (matches the
          aiChat SidebarOption width); 17px left padding + 16px right
          padding centres it inside the 273px shell. */}
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className={[
          'absolute inset-0 overflow-y-auto scrollbar-hide',
          'pt-[20px] pb-[8px] pl-[17px]',
          // Shrink right padding when the scrollbar is visible so the
          // 4px bar + 4px gap sit flush against the inner column.
          overflows ? 'pr-[8px]' : 'pr-[16px]',
        ].join(' ')}
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex flex-col gap-[24px] items-start w-[240px]">
          {/* Top "New chat" row — rendered on every variant.
              `action="add"` reveals a + icon on hover (matches Figma
              "new chat" aiChat state). */}
          <SidebarOption
            variant="aiChat"
            label={newChatLabel}
            onClick={onNewChat}
            action="add"
          />

          {/* Dated history groups */}
          {groups.map((group, gi) => (
            <div
              key={group.label ?? gi}
              className="flex flex-col gap-[8px] items-start w-full"
            >
              {/* Group header — 10px DemiBold, 16px left-padded to sit
                  flush with the row text (rows have px-[16px] padding) */}
              <div className="flex items-center px-[16px]">
                <p className="text-xxs-strong font-demibold text-black leading-[14px] whitespace-nowrap">
                  {group.label}
                </p>
              </div>

              {/* Group items. Rows stack without extra gap — each row
                  owns its vertical padding so the visual rhythm comes
                  from py-[12px] inside SidebarOption itself. */}
              <div className="flex flex-col items-start w-full">
                {group.items.map((item) => {
                  const itemId = item.id ?? item.label
                  return (
                    <SidebarOption
                      key={itemId}
                      variant="aiChat"
                      label={item.label}
                      selected={selectedId !== undefined && itemId === selectedId}
                      onClick={() => {
                        item.onClick?.()
                        onSelect?.(itemId)
                      }}
                      // Hover-reveal trash icon; fires onDelete
                      // independently of row selection when wired.
                      action="delete"
                      onAction={onDelete ? () => onDelete(itemId) : undefined}
                    />
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scrollbar overlay — only rendered when content overflows.
          Matches the 4px-from-right offset the Scrollbar component
          elsewhere uses (right-[4px]); top/bottom mirror the inner
          scroll padding so the track aligns with the content viewport. */}
      {overflows && (
        <div className="absolute right-[4px] top-[20px] bottom-[8px] flex items-stretch pointer-events-none">
          <Scrollbar
            thumbRatio={scrollState.thumbRatio}
            scrollProgress={scrollState.progress}
            className="h-full"
          />
        </div>
      )}
    </aside>
  )
}
