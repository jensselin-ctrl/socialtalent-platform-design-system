/**
 * FilterBar — Row of filter dropdowns with an Apply/Clear action flow
 *
 * Figma node 16833-28563. Horizontal filter bar used above insights /
 * reports tables — wraps a row of `FilterDropdown` instances and
 * trails with a `FilterApply` action block on the right.
 *
 * Layout
 *   • 1216px total width (override via `width`), top-aligned so open
 *     multi-select panels don't push other triggers down
 *   • 56px left inset, `justify-between` so the action block anchors
 *     to the right
 *   • Filter row: `flex flex-wrap gap-[8px]` — accepts any children
 *     (typically `<FilterDropdown />` instances)
 *
 * Action flow (reuses `FilterApply`)
 *   Parent drives the flow via `state` + `onApply` + `onClear`. Typical
 *   lifecycle:
 *     1. Idle           — `state="none"` (nothing rendered on the right)
 *     2. User changes a filter → parent sets `state="apply"` (emerald
 *        "Apply" button activates)
 *     3. User clicks Apply → parent sets `state="loading"` and runs the
 *        query; `FilterApply` renders the `LoadSpinner`
 *     4. Query settles → parent sets `state="clear"` (ocean-bordered
 *        "Clear" button), user can click to reset
 *     5. If user changes another filter while already applied → parent
 *        sets `state="apply-and-clear"` (both buttons side-by-side)
 *
 * Props
 *   children   ReactNode — filter row content. Typically a list of
 *                          `<FilterDropdown />` instances.
 *   state      "none" | "apply" | "loading" | "clear" | "apply-and-clear"
 *                        — current action-flow state. Default `"none"`
 *                          (no action block rendered).
 *   onApply    function  — Apply click handler
 *   onClear    function  — Clear click handler
 *   width      number|string — default 1216 (px). Pass `'100%'` for
 *                              a fluid bar.
 *   className  string
 *
 * Usage
 *   const [state, setState] = useState('none')
 *   const [range, setRange] = useState('last-90')
 *   const [committed, setCommitted] = useState({ range: 'last-90' })
 *
 *   // Derive the action-flow state from changes and the prior commit.
 *   useEffect(() => {
 *     const hasPending = range !== committed.range
 *     const hasApplied = committed.range !== null
 *     if (hasPending && hasApplied) setState('apply-and-clear')
 *     else if (hasPending) setState('apply')
 *     else if (hasApplied) setState('clear')
 *     else setState('none')
 *   }, [range, committed])
 *
 *   <FilterBar
 *     state={state}
 *     onApply={() => { setState('loading'); runQuery().then(() => setCommitted({ range })) }}
 *     onClear={() => { setRange(null); setCommitted({ range: null }) }}
 *   >
 *     <FilterDropdown options={ranges} value={range} onChange={setRange} />
 *   </FilterBar>
 */

import FilterApply from './FilterApply'

export default function FilterBar({
  children,
  state = 'none',
  onApply,
  onClear,
  width = 1216,
  className = '',
}) {
  const widthStyle = typeof width === 'number' ? `${width}px` : width
  const showAction = state !== 'none'

  return (
    <div
      className={[
        // `items-start` so when a multi-select filter opens its panel
        // the other triggers stay pinned at the top of the row
        // (otherwise `items-center` would re-centre them vertically
        // as the open column grows, pushing them downward).
        'flex items-start justify-between pl-[56px]',
        className,
      ].filter(Boolean).join(' ')}
      style={{ width: widthStyle }}
    >
      {/* Filter row — flex-wrap so narrow viewports break rows cleanly
          instead of clipping. 8px gap matches Figma. */}
      <div className="flex flex-wrap items-start gap-[8px]">
        {children}
      </div>

      {/* Action flow. Kept in the layout stream so it aligns to the
          42px trigger height; omitted entirely when `state="none"` so
          there's no empty slot in the idle state. */}
      {showAction && (
        <div className="shrink-0">
          <FilterApply state={state} onApply={onApply} onClear={onClear} />
        </div>
      )}
    </div>
  )
}
