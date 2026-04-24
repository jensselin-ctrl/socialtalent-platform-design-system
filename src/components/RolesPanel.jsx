/**
 * RolesPanel — Hire-page "Roles / Interviews / Templates" overview card
 * (Figma node 15878-26587 "Roles", covers all 12 variants in the
 * 15878-26598 "Roles block content" frame).
 *
 * 1280px white rounded card that crowns the Hire page. Composes, top to
 * bottom:
 *   1.  Tab row — 2 or 3 fixed-width (194×50) forest/frost tabs with
 *       rounded top corners, separated by a 1px black underline that
 *       stretches the full 1216px content width.
 *   2.  Search row — 410px `SearchInput` + outlined ocean "Search" CTA
 *       (reuses `SearchLearningBlock`).
 *   3.  Content — `RoleHeader` (or custom header) followed by either
 *       a list of rows (typically `RolesBlock` instances) OR an empty
 *       state pill with a centred icon + label.
 *   4.  Optional `Pagination` footer (matches the "Full" variant —
 *       the 868px tall full-list card uses pagination rather than an
 *       internal scrollbar).
 *
 * Three states per Figma — driven entirely by data:
 *   - Empty  → `rows = []`. Empty-state pill takes the row slot.
 *   - Some   → a handful of rows, no pagination.
 *   - Full   → many rows + `pagination` prop supplied.
 *
 * Four types — also data-driven:
 *   - Roles            (tabs: Your roles / Assigned interviews)
 *   - Your templates   (tabs: Your roles / Assigned interviews)
 *   - Interviews       (tabs: Your roles / Assigned interviews)
 *   - Company templates (tabs: Your roles / Assigned interviews / Role templates)
 *
 * The tab row itself isn't type-aware — pass whatever label array you
 * need. `activeTab` is controlled; omit `onTabChange` for display-only
 * panels.
 *
 * Atomic composition — no new primitives:
 *   - `SearchLearningBlock` (search row)
 *   - `RoleHeader` (column header pill)
 *   - `Pagination` (footer)
 *   - `UserIcon` (default empty-state glyph)
 *
 * Props:
 *   tabs              string[]                 default: ['Your roles', 'Assigned interviews']
 *   activeTab         string                   Currently active tab label (controlled)
 *   defaultActiveTab  string                   Fallback for uncontrolled mode
 *   onTabChange       function(label)
 *
 *   searchValue       string                   Controlled search value
 *   onSearchChange    function(next)
 *   onSearch          function(value)
 *   onSearchClear     function
 *   searchPlaceholder string                   default: 'Search for roles'
 *   searchWidth       number                   default: 410
 *
 *   header            ReactNode                Override the column header.
 *                                               Default: <RoleHeader label={headerLabel} width={1216} />.
 *   headerLabel       string                   default: 'Your roles'
 *
 *   children          ReactNode                Row content. When falsy / empty,
 *                                               the empty-state pill is rendered.
 *   emptyIcon         ReactNode                default: <UserIcon size={20} />
 *   emptyLabel        string                   default: "So far there's no roles created by you"
 *
 *   pagination        {
 *                       currentPage, totalPages, onPageChange,
 *                       itemsPerPage?, itemsPerPageOptions?,
 *                       onItemsPerPageChange?,
 *                     }
 *                                               Renders the Full-variant footer:
 *                                               centred `Pagination` bar, plus a
 *                                               right-aligned `ItemsPerPage` selector
 *                                               when `onItemsPerPageChange` is supplied.
 *
 *   className         string
 */

import { Children, useState } from 'react'
import SearchLearningBlock from './SearchLearningBlock'
import RoleHeader from './RoleHeader'
import Pagination from './Pagination'
import ItemsPerPage from './ItemsPerPage'
import { UserIcon } from '../Icons'

const INNER_WIDTH = 1216

// Internal tab — fixed 194×50 pill with rounded top corners. Active = forest
// + white, inactive = frost + black-75. Matches the Figma exactly (the
// generic `TabButton` is text-hugging rather than fixed-width, so we inline
// this small variant here rather than bend `TabButton`'s geometry).
// Exact Figma geometry (node 15878-22591 / 22592 / 22616): 194×50 pill
// with rounded top corners, `py-[16px]`, centred single-line label.
// Active = forest + white, inactive = frost + black-75 (#545452).
//
// Horizontal padding / text width: Figma exports `px-[46px]` + an inner
// `w-[140px]` text column. In practice the Figma file *rendered* the
// text on a single line — the 140px was a layout artefact, not a hard
// measure. Faithfully porting those two values together causes the
// text to wrap locally because TT Hoves Pro renders slightly wider in
// Chrome than in Figma's canvas. `whitespace-nowrap` on the label +
// `overflow-hidden` on the pill guarantees the visual matches Figma
// exactly: one line, centred inside the 194×50 box.
function PanelTab({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="tab"
      aria-selected={active}
      className={[
        'w-[194px] h-[50px] rounded-tl-[5px] rounded-tr-[5px]',
        'flex items-center justify-center py-[16px] overflow-hidden',
        'text-sm-strong font-demibold leading-[18px] text-center',
        'whitespace-nowrap transition-colors',
        active
          ? 'bg-forest text-white'
          : 'bg-frost text-black-75 hover:bg-pistache hover:text-black',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

export default function RolesPanel({
  tabs = ['Your roles', 'Assigned interviews'],
  activeTab,
  defaultActiveTab,
  onTabChange,

  searchValue = '',
  onSearchChange,
  onSearch,
  onSearchClear,
  searchPlaceholder = 'Search for roles',
  searchWidth = 410,

  header,
  headerLabel = 'Your roles',

  children,

  emptyIcon,
  emptyLabel = "So far there's no roles created by you",

  pagination,

  className = '',
}) {
  // Uncontrolled tab fallback — picks `defaultActiveTab` if supplied, else
  // the first tab. Controlled parents pass `activeTab` + `onTabChange`.
  const [internalTab, setInternalTab] = useState(defaultActiveTab ?? tabs[0])
  const resolvedTab = activeTab ?? internalTab
  const handleTabClick = (label) => {
    if (onTabChange) onTabChange(label)
    else setInternalTab(label)
  }

  // `Children.count` treats an empty <></> as 0 and ignores `false` / `null`
  // so `{rows.length ? rows.map(...) : null}` → empty-state path works.
  const hasChildren = Children.count(children) > 0
  const resolvedEmptyIcon = emptyIcon ?? <UserIcon size={20} />

  return (
    <div
      // Figma 15878-26587 spec: symmetric `p-[32px]` with `gap-[48px]`
      // between the top-level sections (tabs row / search row / content +
      // ItemsPerPage / Pagination). The 48px gap only applies BETWEEN
      // major sections — inside the content section we use a tight 16px
      // sub-gap so ItemsPerPage sits 16px below the last row, matching
      // the `InterviewFeedbackBlock` pattern.
      className={`w-[1280px] bg-white rounded-[20px] p-[32px] flex flex-col gap-[48px] items-start ${className}`}
    >
      {/* Tab row with 1px black underline beneath the tabs */}
      <div className="flex flex-col w-full" style={{ width: INNER_WIDTH }}>
        <div className="flex gap-[24px]" role="tablist">
          {tabs.map((label) => (
            <PanelTab
              key={label}
              label={label}
              active={label === resolvedTab}
              onClick={() => handleTabClick(label)}
            />
          ))}
        </div>
        <div className="h-px bg-black w-full" />
      </div>

      {/* Search row */}
      <SearchLearningBlock
        value={searchValue}
        onChange={onSearchChange}
        onSearch={onSearch}
        onClear={onSearchClear}
        placeholder={searchPlaceholder}
        width={searchWidth}
      />

      {/* Content section — header + rows, plus a right-aligned ItemsPerPage
          bundled inside the same column. The outer 16px gap sets the
          distance between the last row and the ItemsPerPage selector
          (Figma "Full" state). `items-end` right-aligns ItemsPerPage while
          the inner header+rows block stretches full width via `w-full`. */}
      <div
        className="flex flex-col gap-[16px] items-end"
        style={{ width: INNER_WIDTH }}
      >
        <div className="flex flex-col gap-[8px] items-start w-full">
          {header ?? <RoleHeader label={headerLabel} width={INNER_WIDTH} />}

          {hasChildren ? (
            // Row list — a tight 8px gap stack so the column width of each
            // row exactly matches the 1216px header (pass `width={1216}` or
            // `className="w-full"` on `RolesBlock` instances).
            <div className="flex flex-col gap-[8px] items-start w-full">
              {children}
            </div>
          ) : (
            // Empty state — frost pill, centred icon + label. Matches Figma
            // "State = Empty" variant for every type.
            <div className="bg-frost rounded-[10px] p-[20px] flex flex-col gap-[12px] items-center w-full">
              <span className="inline-flex size-[20px] items-center justify-center text-black shrink-0">
                {resolvedEmptyIcon}
              </span>
              <p className="text-sm-strong font-demibold leading-[18px] text-black text-center">
                {emptyLabel}
              </p>
            </div>
          )}
        </div>

        {pagination?.onItemsPerPageChange && (
          <ItemsPerPage
            value={pagination.itemsPerPage ?? 10}
            options={pagination.itemsPerPageOptions}
            onChange={pagination.onItemsPerPageChange}
          />
        )}
      </div>

      {/* Centred Pagination footer — 48px below the content section via the
          outer `gap-[48px]`, matching the Figma "Full" state spacing. */}
      {pagination && (
        <div className="flex justify-center w-full" style={{ width: INNER_WIDTH }}>
          <Pagination
            currentPage={pagination.currentPage ?? 1}
            totalPages={pagination.totalPages ?? 1}
            onChange={pagination.onPageChange}
          />
        </div>
      )}
    </div>
  )
}
