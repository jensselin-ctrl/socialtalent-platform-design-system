/**
 * PerformanceMetricsBlock — 1280px white rounded-20 page-section card for
 * the Insights surface (Figma node 15553-10354 "InterviewerMetric", 2 variants:
 * Default = Interviewer / Variant2 = Team).
 *
 * Pure composition over existing primitives:
 *   - `IconBlockHeader` for the icon + H3 title row
 *   - `InsightsRow` (header + data rows, green/grey zebra, 32px DotsMenu trailer)
 *   - `FilterDropdown` for the 131px "Export" trigger (top-right)
 *   - `ItemsPerPage` + `Pagination` for the interviewer-variant footer
 *   - `DotsMenu` in each row trailer
 *   - `InterviewingIcon` / `TeamIcon` from the icon library
 *
 * Variant differences (Figma):
 *   - `variant="interviewer"` — `InterviewingIcon`, "Interviewer Performance
 *     Metrics" title, first column "Interviewer", 10 default rows, footer
 *     visible (`ItemsPerPage` right-aligned + centred `Pagination`).
 *   - `variant="team"` — `TeamIcon`, "Team interview performance metrics"
 *     title, first column "Team", 5 default rows, no footer.
 *
 * Columns are otherwise identical:
 *   Interviewer/Team · # Interviews · Plan coverage % · Risky interviews %
 *   · Candidate talk ratio % · Episodes watched · Activities completed
 *   · 32px trailer slot (header empty, rows DotsMenu).
 *
 * Widths [140, 90, 140, 140, 140, 140, 140] + 32 trailer match the Figma
 * column metrics 1:1; "Candidate talk ratio %" is intentionally
 * non-sortable per the source.
 *
 * Props:
 *   variant            "interviewer" | "team"        default: "interviewer"
 *   icon               ReactNode                     defaults per variant
 *   title              string                        defaults per variant
 *   caption            string                        default: Figma copy
 *   headers            string[]                      defaults per variant (first column changes)
 *   rows               (string|number)[][]           default seed per variant
 *   columnWidths       number[]                      default: [140, 90, 140, 140, 140, 140, 140]
 *   sortable           boolean[]                     default: [t, t, t, t, false, t, t]
 *   dotsMenuOptions    string[]                      default: 3 row actions
 *   exportOptions      string[]                      default: 2 export options
 *
 *   // Footer (interviewer variant only — `team` always hides the footer)
 *   showFooter         boolean                       defaults from variant
 *   itemsPerPage       number                        default: 10
 *   itemsPerPageOptions number[]                     default: [10, 20, 30, 40, 50]
 *   onItemsPerPageChange function(n)
 *   currentPage        number                        default: 1
 *   totalPages         number                        default: 3
 *   onPageChange       function(n)
 *
 *   className          string
 */

import { useState } from 'react'
import IconBlockHeader from './IconBlockHeader'
import InsightsRow from './InsightsRow'
import FilterDropdown from './FilterDropdown'
import ItemsPerPage from './ItemsPerPage'
import Pagination from './Pagination'
import DotsMenu from './DotsMenu'
import { InterviewingIcon, TeamIcon } from '../Icons'

const DEFAULT_CAPTION =
  'Click column headers to sort. Identify who needs coaching based on performance metrics.'

const DEFAULT_COLUMN_WIDTHS = [140, 90, 140, 140, 140, 140, 140]
const DEFAULT_SORTABLE = [true, true, true, true, false, true, true]
const DEFAULT_DOTS_OPTIONS = ['View profile', 'View interviews', 'Send a message']
const DEFAULT_EXPORT_OPTIONS = ['Export as CSV', 'Export as PDF']

const SHARED_HEADERS_TAIL = [
  '# Interviews',
  'Plan coverage %',
  'Risky interviews %',
  'Candidate talk ratio %',
  'Episodes watched',
  'Activities completed',
]

const VARIANT_DEFAULTS = {
  interviewer: {
    icon: <InterviewingIcon size={32} />,
    title: 'Interviewer Performance Metrics',
    firstColumnLabel: 'Interviewer',
    showFooter: true,
    rows: [
      ['Mia Thompson', 25, 74, 8, 53, 30, 7],
      ['Liam Johnson', 34, 67, 5, 82, 15, 9],
      ['Sophia Martinez', 21, 88, 3, 49, 22, 6],
      ['Noah Brown', 18, 91, 4, 58, 11, 10],
      ['Emma Wilson', 29, 76, 1, 44, 17, 3],
      ['Oliver Davis', 27, 85, 6, 39, 23, 5],
      ['Ava Garcia', 14, 92, 7, 50, 28, 8],
      ['Lucas Martinez', 36, 79, 2, 45, 20, 12],
      ['Isabella Lee', 33, 70, 9, 55, 18, 4],
      ['Ethan Clark', 26, 84, 3, 41, 24, 10],
    ],
  },
  team: {
    icon: <TeamIcon size={32} />,
    title: 'Team interview performance metrics',
    firstColumnLabel: 'Team',
    showFooter: false,
    rows: [
      ['Marketing Team', 30, 80, 12, 45, 25, 10],
      ['Development Team', 40, 70, 8, 90, 20, 11],
      ['Customer Support Team', 25, 95, 5, 50, 30, 7],
      ['Human Resources Team', 20, 100, 6, 60, 15, 14],
      ['Finance Team', 35, 80, 2, 50, 20, 4],
    ],
  },
}

export default function PerformanceMetricsBlock({
  variant = 'interviewer',
  icon,
  title,
  caption = DEFAULT_CAPTION,
  headers,
  rows,
  columnWidths = DEFAULT_COLUMN_WIDTHS,
  sortable = DEFAULT_SORTABLE,
  dotsMenuOptions = DEFAULT_DOTS_OPTIONS,
  exportOptions = DEFAULT_EXPORT_OPTIONS,

  showFooter,
  itemsPerPage,
  itemsPerPageOptions = [10, 20, 30, 40, 50],
  onItemsPerPageChange,
  currentPage,
  totalPages = 3,
  onPageChange,

  className = '',
}) {
  const config = VARIANT_DEFAULTS[variant] ?? VARIANT_DEFAULTS.interviewer
  const resolvedIcon = icon ?? config.icon
  const resolvedTitle = title ?? config.title
  const resolvedRows = rows ?? config.rows
  const resolvedHeaders =
    headers ?? [config.firstColumnLabel, ...SHARED_HEADERS_TAIL]
  const resolvedShowFooter = showFooter ?? config.showFooter

  const [exportValue, setExportValue] = useState(null)
  const [internalPerPage, setInternalPerPage] = useState(10)
  const [internalPage, setInternalPage] = useState(1)

  const perPageValue = itemsPerPage ?? internalPerPage
  const handlePerPage = (next) => {
    if (itemsPerPage === undefined) setInternalPerPage(next)
    onItemsPerPageChange?.(next)
  }

  const pageValue = currentPage ?? internalPage
  const handlePage = (next) => {
    if (currentPage === undefined) setInternalPage(next)
    onPageChange?.(next)
  }

  return (
    <div
      className={`
        w-[1280px] bg-white rounded-[20px] p-[32px]
        flex flex-col items-center gap-[48px]
        ${className}
      `}
    >
      <div className="flex flex-col gap-[16px] items-end w-full">
        <div className="flex flex-col gap-[40px] w-full">
          {/* Header row — title block (left) + Export trigger (right) */}
          <div className="flex items-start justify-between w-full">
            <div className="flex flex-col gap-[2px]">
              <IconBlockHeader icon={resolvedIcon} label={resolvedTitle} />
              <div className="pl-[56px]">
                <p className="text-sm font-regular text-black leading-[18px] whitespace-nowrap">
                  {caption}
                </p>
              </div>
            </div>
            <FilterDropdown
              type="single"
              label="Export"
              options={exportOptions}
              value={exportValue}
              onChange={setExportValue}
              width={131}
            />
          </div>

          {/* Table — sticky 1216px column grid: header row + data rows */}
          <div className="flex flex-col gap-[8px]">
            <InsightsRow
              variant="header"
              cells={resolvedHeaders}
              columnWidths={columnWidths}
              sortable={sortable}
              trailerWidth={32}
            />
            <div className="flex flex-col gap-[4px]">
              {resolvedRows.map((row, i) => (
                <InsightsRow
                  key={`${variant}-row-${i}`}
                  colour={i % 2 === 0 ? 'green' : 'grey'}
                  cells={row.map(String)}
                  columnWidths={columnWidths}
                  trailerWidth={32}
                  trailer={<DotsMenu options={dotsMenuOptions} />}
                />
              ))}
            </div>
          </div>
        </div>

        {resolvedShowFooter && (
          <ItemsPerPage
            value={perPageValue}
            options={itemsPerPageOptions}
            onChange={handlePerPage}
          />
        )}
      </div>

      {resolvedShowFooter && (
        <Pagination
          currentPage={pageValue}
          totalPages={totalPages}
          onChange={handlePage}
        />
      )}
    </div>
  )
}
