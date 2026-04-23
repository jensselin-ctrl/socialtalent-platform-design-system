/**
 * InterviewFeedbackBlock — "Your interview feedback" insights table card
 * (Figma node 15831-3546 "InterviewerMetric").
 *
 * 1280px white rounded card covering all three Figma variants:
 *
 *   - "No feedback yet" — header + column header + empty-state block
 *   - "Less than 10"    — header + column header + row list, no paging
 *   - "More than 10"    — header + column header + row list + ItemsPerPage
 *                         + Pagination footer
 *
 * Variant detection is implicit: pass `rows=[]` for the empty state and
 * supply the optional `pagination` prop to get the footer controls.
 *
 * Atomic composition — no new primitives. The shell wires together:
 *   - `InsightsRow` — header row (uses `SortButton` per cell) + alternating
 *     green/grey data rows. Pass `onSort` / `sortState` through.
 *   - `ItemsPerPage` (right-aligned) + `Pagination` (centred footer) for the
 *     10+ variant — the existing small-component primitives.
 *   - `FeedbackIcon` and `InterviewingIcon` from the icon library.
 *
 * The empty state is rendered inline rather than via `HomeBlock type="empty"`
 * because `HomeBlock` caps at 564px (it's a home-page widget), while the
 * empty row here spans the full 1216px insights column.
 *
 * Props:
 *   title             string    default: "Your interview feedback"
 *   description       string    default: "Click column headers to sort. …"
 *   icon              ReactNode default: <FeedbackIcon size={32} />
 *
 *   columns           string[]  default: ['Feedback type', 'Severity Guidance:', 'Date']
 *   columnWidths      number[]  default: [400, 140, 140]
 *   actionWidth       number    default: 200
 *
 *   sortable          boolean | boolean[]   default: true
 *   sortState         "none" | "asc" | "desc" | ("none"|"asc"|"desc")[]
 *   onSort            function   (index) => void
 *
 *   rows              Array<{ cells: [string, string, string], onView?: () => void }>
 *                     Empty array triggers the empty-state variant.
 *
 *   // Empty state overrides
 *   emptyIcon         ReactNode default: <InterviewingIcon size={20} />
 *   emptyLabel        string    default: "No interview feedback."
 *
 *   // Pagination — pass to enable the footer
 *   pagination        {
 *     currentPage:         number,
 *     totalPages:          number,
 *     onPageChange:        function,
 *     itemsPerPage?:       number,
 *     itemsPerPageOptions?: number[],
 *     onItemsPerPageChange?: function,
 *   }
 *
 *   className         string
 */

import InsightsRow from './InsightsRow'
import ItemsPerPage from './ItemsPerPage'
import Pagination from './Pagination'
import { FeedbackIcon, InterviewingIcon } from '../Icons'

const DEFAULT_COLUMNS = ['Feedback type', 'Severity Guidance:', 'Date']
const DEFAULT_WIDTHS  = [400, 140, 140]
const DEFAULT_DESCRIPTION =
  'Click column headers to sort. Identify where you need to improve on your interview skills.'

// Full-width empty state — frost pill matching the Figma "Roles block"
// empty variant (node 16320-8209). Inline instead of `HomeBlock` because
// `HomeBlock` caps at 564px.
function EmptyState({ icon, label }) {
  return (
    <div className="bg-frost rounded-[10px] p-[20px] flex flex-col items-center gap-[12px] w-full">
      {icon}
      <p className="text-sm-strong font-demibold text-black leading-[18px] text-center">
        {label}
      </p>
    </div>
  )
}

export default function InterviewFeedbackBlock({
  title = 'Your interview feedback',
  description = DEFAULT_DESCRIPTION,
  icon,

  columns = DEFAULT_COLUMNS,
  columnWidths = DEFAULT_WIDTHS,
  actionWidth = 200,

  sortable = true,
  sortState,
  onSort,

  rows = [],

  emptyIcon,
  emptyLabel = 'No interview feedback.',

  pagination,

  className = '',
}) {
  const resolvedIcon = icon ?? <FeedbackIcon size={32} />
  const hasRows = rows.length > 0
  const hasPagination = !!pagination

  return (
    <div className={`bg-white rounded-[20px] p-[32px] w-[1280px] flex flex-col gap-[48px] items-center ${className}`}>
      {/* ── Content column (header + table + optional items-per-page) ── */}
      <div className="flex flex-col gap-[16px] items-end w-full">
        {/* Header block — icon + title on one line, description indented 56px
            (32px icon + 24px gap) so it hangs under the title text. */}
        <div className="flex flex-col gap-[2px] items-start w-full">
          <div className="flex items-center gap-[24px]">
            <span className="shrink-0 inline-flex size-[32px] items-center justify-center text-black">
              {resolvedIcon}
            </span>
            <p className="text-h3 font-demibold text-black leading-[29.3px] whitespace-nowrap">
              {title}
            </p>
          </div>
          {description && (
            <p className="text-sm font-regular text-black leading-[18px] pl-[56px]">
              {description}
            </p>
          )}
        </div>

        {/* Table — header row + rows list, or empty state. 8px gap between
            header row and data group matches Figma node 16320-8053 / 7890. */}
        <div className="flex flex-col gap-[8px] items-start w-full">
          <InsightsRow
            variant="header"
            cells={columns}
            columnWidths={columnWidths}
            actionWidth={actionWidth}
            sortable={sortable}
            sortState={sortState}
            onSort={onSort}
          />
          {hasRows ? (
            <div className="flex flex-col gap-[4px] items-start w-full">
              {rows.map((r, i) => (
                <InsightsRow
                  key={i}
                  colour={i % 2 === 0 ? 'green' : 'grey'}
                  cells={r.cells}
                  columnWidths={columnWidths}
                  actionWidth={actionWidth}
                  onCta={r.onView}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={emptyIcon ?? <InterviewingIcon size={20} />}
              label={emptyLabel}
            />
          )}
        </div>

        {/* Right-aligned ItemsPerPage — only rendered in the paginated
            variant. Sits on its own line above the centred pagination bar. */}
        {hasPagination && pagination.onItemsPerPageChange && (
          <ItemsPerPage
            value={pagination.itemsPerPage ?? 10}
            options={pagination.itemsPerPageOptions}
            onChange={pagination.onItemsPerPageChange}
          />
        )}
      </div>

      {/* ── Pagination footer — centred below the content column. ── */}
      {hasPagination && (
        <Pagination
          currentPage={pagination.currentPage ?? 1}
          totalPages={pagination.totalPages ?? 1}
          onChange={pagination.onPageChange}
        />
      )}
    </div>
  )
}
