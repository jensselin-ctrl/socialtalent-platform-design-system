/**
 * FilterDropdown — 200px-wide filter select with two modes
 *
 * Figma node 15531-23102. Rectangular dropdown filter used in the
 * platform's header filter rows. Covers all Figma variants — Range /
 * Licence type / My content / My acheivments (single-select) and
 * Core team / Region (multi-select with checklist + overlay
 * scrollbar) — via a single `type` prop.
 *
 * Closed state (both modes):
 *   • 200×42 `bg-white border border-black rounded-[4px]`
 *   • `px-[16px] py-[12px]`, 14px DemiBold label + 18px chevron
 *
 * Open trigger:
 *   • single-select → `bg-emerald text-white`, chevron up
 *   • multi-select  → stays white (cursor-caret input affordance),
 *                      chevron up
 *
 * Panel (single-select):
 *   • White card, black border, `p-[2px] gap-[2px]`
 *   • Each row: `px-[9px] py-[13px] rounded-[2px]`, 12px Medium
 *     — default `bg-frost`, hover `bg-emerald text-white`,
 *     selected `bg-ocean text-white` (reuses the same palette as
 *     `DropdownMenuItem`)
 *
 * Panel (multi-select):
 *   • White card, black border, 432px tall by default, `rounded-[4px]`
 *   • Checklist rows — 16px `Checkbox` + 12px Medium label, 16px gap
 *   • Overlay `Scrollbar` when content exceeds the viewport
 *
 * Props
 *   type        "single" | "multi"  default: "single"
 *   label       string              — text shown in the trigger when
 *                                      nothing is selected or (multi)
 *                                      the resting label. For single-
 *                                      select, the selected option's
 *                                      label replaces this when set.
 *   options     (string | { value, label })[]
 *                                   — available options
 *   value       string | string[]   — current selection. Single:
 *                                      one option value. Multi: array
 *                                      of option values.
 *   onChange    function            — single: `(value: string) => void`
 *                                     multi:  `(values: string[]) => void`
 *   open        boolean             — controlled open state
 *   defaultOpen boolean             — uncontrolled initial state
 *   onOpenChange function           — `(open: boolean) => void`
 *   width       number | string     — default 200 (px)
 *   maxHeight   number              — multi-select panel max height
 *                                      in px. Default 432
 *   panelMaxHeight number            — single-select panel max height
 *                                      in px. When set, the single-
 *                                      select list becomes scrollable
 *                                      with an overlay `Scrollbar`
 *                                      (matches the language-selector
 *                                      pattern). Omit for an
 *                                      unconstrained list.
 *   className   string
 *
 * Usage
 *   // Single-select
 *   const [range, setRange] = useState('last-90')
 *   <FilterDropdown
 *     options={[
 *       { value: 'last-7',  label: 'Last 7 days' },
 *       { value: 'last-30', label: 'Last 30 days' },
 *       { value: 'last-90', label: 'Last 90 days' },
 *       { value: 'custom',  label: 'Custom range' },
 *     ]}
 *     value={range}
 *     onChange={setRange}
 *   />
 *
 *   // Multi-select
 *   const [teams, setTeams] = useState([])
 *   <FilterDropdown
 *     type="multi"
 *     label="Team"
 *     options={['Legal Eagles', 'HR Heroes', 'Finance Wizards', …]}
 *     value={teams}
 *     onChange={setTeams}
 *   />
 */

import { useRef, useState, useEffect, useCallback } from 'react'
import { DropdownArrowDownIcon, DropdownArrowUpIcon } from '../Icons'
import Checkbox from './Checkbox'
import Scrollbar from './Scrollbar'
import AlertBadge from './AlertBadge'

// Normalise option input — accepts plain strings or { value, label } pairs.
function normaliseOptions(options) {
  return options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  )
}

export default function FilterDropdown({
  type = 'single',
  label = 'Select',
  options = [],
  value,
  onChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  width = 200,
  maxHeight = 432,
  panelMaxHeight,
  className = '',
}) {
  const isControlled = openProp !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const open = isControlled ? openProp : internalOpen

  const setOpen = (next) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const norm = normaliseOptions(options)
  const widthStyle = typeof width === 'number' ? `${width}px` : width

  const isMulti = type === 'multi'
  const multiCount = isMulti && Array.isArray(value) ? value.length : 0
  const hasMultiSelection = multiCount > 0

  // Trigger label:
  //   • Single-select → selected option's label (falls back to `label`)
  //   • Multi-select  → always the plain `label` (count is surfaced via
  //     an `AlertBadge` next to the label, matching the `Dropdown`
  //     component's closed-with-filter state)
  const selectedLabel = !isMulti
    ? (norm.find((o) => o.value === value)?.label ?? label)
    : label

  // Emerald (active) state — reuses the `Dropdown` component's rules:
  //   • single-select open, OR
  //   • multi-select open WITH selected items
  // Closed + selected multi-select stays white and shows the lime
  // AlertBadge; clicking to open lights the trigger emerald.
  const isEmerald = open && (isMulti ? hasMultiSelection : true)

  // Close on click-outside.
  const rootRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return (
    <div
      ref={rootRef}
      className={['relative inline-flex flex-col items-start gap-[4px]', className].filter(Boolean).join(' ')}
      style={{ width: widthStyle }}
    >
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={[
          'w-full flex items-center justify-between gap-[12px]',
          'px-[16px] py-[12px] rounded-[4px]',
          'border',
          // Emerald only when the panel is open AND active:
          //   • single-select open → emerald
          //   • multi-select open WITH selections → emerald
          // Otherwise white trigger with black border.
          isEmerald
            ? 'bg-emerald border-emerald text-white'
            : 'bg-white border-black text-black',
          'transition-colors',
        ].join(' ')}
      >
        {/* Multi-select open with NO selections yet: render an empty
            cursor caret that mimics a text input ready to receive
            search input. All other states show the label. */}
        {isMulti && open && !hasMultiSelection ? (
          <span className="flex-1 h-[18px] border-l border-black animate-pulse" aria-hidden="true" />
        ) : (
          <span className="text-sm-strong font-demibold leading-[18px] whitespace-nowrap text-left">
            {selectedLabel}
          </span>
        )}

        <span className="flex items-center gap-[12px] shrink-0">
          {/* Lime count badge — only when multi-select is closed AND
              has selected items (reuses `Dropdown`'s closed+count
              visual convention). */}
          {isMulti && !open && hasMultiSelection && (
            <AlertBadge count={multiCount} />
          )}

          {open ? (
            <DropdownArrowUpIcon size={18} className={isEmerald ? 'text-white' : 'text-black'} />
          ) : (
            <DropdownArrowDownIcon size={18} className="text-black" />
          )}
        </span>
      </button>

      {/* Panel — absolutely-positioned overlay so it floats above
          surrounding content (filter bar, page-header card, etc.)
          instead of growing the parent's height. `top-full` anchors
          it directly below the 42px trigger; 4px margin-top keeps
          the 4px gap from the Figma spec. */}
      {open && (
        <div className="absolute left-0 right-0 top-full mt-[4px] z-20">
          {isMulti ? (
            <MultiPanel
              options={norm}
              value={value ?? []}
              onChange={onChange}
              maxHeight={maxHeight}
            />
          ) : (
            <SinglePanel
              options={norm}
              value={value}
              onChange={(next) => { onChange?.(next); setOpen(false) }}
              panelMaxHeight={panelMaxHeight}
            />
          )}
        </div>
      )}
    </div>
  )
}

function SinglePanel({ options, value, onChange, panelMaxHeight }) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ thumbRatio: 1, progress: 0, overflows: false })
  const scrollable = typeof panelMaxHeight === 'number'

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflows = scrollHeight > clientHeight + 1
    setScroll({
      thumbRatio: overflows ? clientHeight / scrollHeight : 1,
      progress: overflows ? scrollTop / (scrollHeight - clientHeight) : 0,
      overflows,
    })
  }, [])

  useEffect(() => { if (scrollable) update() }, [scrollable, update, options])

  const items = (
    <div className="flex flex-col gap-[2px] w-full">
      {options.map((opt) => {
        const isSelected = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="option"
            aria-selected={isSelected}
            onClick={() => onChange?.(opt.value)}
            className={[
              'w-full text-left px-[9px] py-[13px] rounded-[2px]',
              'text-xs font-medium leading-[14px]',
              'transition-colors',
              isSelected
                ? 'bg-ocean text-white'
                : 'bg-frost text-black hover:bg-emerald hover:text-white',
            ].join(' ')}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )

  if (!scrollable) {
    return (
      <div
        role="listbox"
        className="w-full bg-white border border-black rounded-[4px] p-[2px]"
      >
        {items}
      </div>
    )
  }

  // Scrollable variant — used by language selector and other long lists.
  // Mirrors the MultiPanel pattern: scroll-hidden viewport inside a
  // fixed-height bordered card + absolute overlay Scrollbar.
  return (
    <div
      role="listbox"
      className="relative w-full bg-white border border-black rounded-[4px] p-[2px]"
      style={{ height: `${panelMaxHeight}px` }}
    >
      <div
        ref={scrollRef}
        onScroll={update}
        className="h-full overflow-y-auto scrollbar-hide pr-[6px]"
        style={{ scrollbarWidth: 'none' }}
      >
        {items}
      </div>
      {scroll.overflows && (
        <div className="absolute right-[4px] top-[4px] bottom-[4px] flex items-stretch pointer-events-none">
          <Scrollbar
            thumbRatio={scroll.thumbRatio}
            scrollProgress={scroll.progress}
            className="h-full"
          />
        </div>
      )}
    </div>
  )
}

function MultiPanel({ options, value = [], onChange, maxHeight }) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ thumbRatio: 1, progress: 0, overflows: false })

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflows = scrollHeight > clientHeight + 1
    setScroll({
      thumbRatio: overflows ? clientHeight / scrollHeight : 1,
      progress: overflows ? scrollTop / (scrollHeight - clientHeight) : 0,
      overflows,
    })
  }, [])

  useEffect(() => { update() }, [update, options])

  const toggle = (v) => {
    const set = new Set(value)
    if (set.has(v)) set.delete(v)
    else set.add(v)
    onChange?.(Array.from(set))
  }

  return (
    <div
      className="relative w-full bg-white border border-black rounded-[4px] pl-[4px] pr-[8px] py-[4px]"
      style={{ height: `${maxHeight}px` }}
    >
      <div
        ref={scrollRef}
        onScroll={update}
        className="h-full overflow-y-auto scrollbar-hide pl-[20px] pr-[4px] py-[20px]"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex flex-col gap-[16px] items-start w-full">
          {options.map((opt) => (
            <Checkbox
              key={opt.value}
              checked={value.includes(opt.value)}
              onChange={() => toggle(opt.value)}
              label={opt.label}
            />
          ))}
        </div>
      </div>

      {scroll.overflows && (
        <div className="absolute right-[4px] top-[4px] bottom-[4px] flex items-stretch pointer-events-none">
          <Scrollbar
            thumbRatio={scroll.thumbRatio}
            scrollProgress={scroll.progress}
            className="h-full"
          />
        </div>
      )}
    </div>
  )
}
