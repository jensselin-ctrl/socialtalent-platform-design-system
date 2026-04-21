/**
 * InterviewCandidateBlock — "Candidate" content stage
 *
 * Used inside the Launch-interview popup (Figma node 16399-43791, 43792,
 * 43794, and 17225-30762). A single component renders all four variants
 * via the `variant` prop so the parent popup can swap between states
 * without unmounting:
 *
 *   • "list"     — just a vertical list of candidate CTAs (e.g. 2–3 picks)
 *                  followed by the outlined "Add candidate" button.
 *   • "search"   — search bar + "Search" side button + scrollable list
 *                  (208px max, custom Scrollbar overlay) + "Add candidate".
 *   • "selected" — centred "Please select candidate" title + search box
 *                  showing the current pick (X-clearable) + "Search" button
 *                  + single result row + "Add candidate".
 *   • "empty"    — centred "Please add a candidate to continue" message
 *                  + "Add candidate".
 *
 * Fixed 390px wide — matches the other Launch-interview content blocks.
 *
 * Props
 *   variant            'list' | 'search' | 'selected' | 'empty'  default: 'list'
 *   candidates         Candidate[]  — { id, label, onClick? }
 *   onSelect           function     — `(id) => void` when a candidate row is clicked
 *   onAdd              function     — "Add candidate" CTA click
 *   searchValue        string       — controlled search input value
 *   onSearchChange     function     — `(next: string) => void`
 *   onSearchSubmit     function     — "Search" side button click
 *   onSearchClear      function     — X button click inside the search input
 *   searchPlaceholder  string       — default: "Search for a candidate"
 *   title              string       — centred title (only in "selected" variant)
 *   emptyMessage       string       — only in "empty" variant
 *   className          string
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRightIcon, AddIcon } from '../Icons'
import SearchInput from './SearchInput'
import Scrollbar from './Scrollbar'

// Full-width emerald CTA row used for picked / suggested candidates.
function CandidateRow({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-center gap-[16px] w-full',
        'bg-emerald rounded-[4px]',
        'px-[20px] py-[12px]',
        'hover:bg-leaf transition-colors',
      ].join(' ')}
    >
      <span className="flex-1 text-left text-xs-strong font-demibold text-white leading-[14px]">
        {label}
      </span>
      <ArrowRightIcon size={16} color="#FFFFFF" className="shrink-0" />
    </button>
  )
}

// Outlined emerald "Add candidate" CTA used by the list / search / selected
// / empty variants (the filled version lives in `InterviewAddCandidateBlock`).
function AddCandidateCta({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-center justify-center gap-[12px]',
        'bg-white border border-emerald rounded-[4px] px-[16px] py-[8px]',
        'text-xs-strong font-demibold text-emerald leading-[14px] whitespace-nowrap',
        'hover:bg-frost transition-colors',
      ].join(' ')}
    >
      Add candidate
      <AddIcon size={12} className="text-emerald" />
    </button>
  )
}

// Search bar + side "Search" button — shared by `search` and `selected`.
function SearchRow({ value, onChange, onClear, onSubmit, placeholder }) {
  return (
    <div className="flex items-center gap-[24px] w-full">
      <SearchInput
        value={value}
        onChange={onChange}
        onClear={onClear}
        placeholder={placeholder}
        className="w-[279px]"
      />
      <button
        type="button"
        onClick={onSubmit}
        className={[
          'flex items-center justify-center',
          'bg-white border border-ocean rounded-[4px]',
          'px-[20px] py-[12px]',
          'text-sm-strong font-demibold text-ocean leading-[18px] whitespace-nowrap',
          'hover:bg-pear transition-colors',
        ].join(' ')}
      >
        Search
      </button>
    </div>
  )
}

export default function InterviewCandidateBlock({
  variant = 'list',
  candidates = [],
  onSelect,
  onAdd,
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
  onSearchClear,
  searchPlaceholder = 'Search for a candidate',
  title = 'Please select candidate',
  emptyMessage = 'Please add a candidate to continue',
  className = '',
}) {
  // Custom scrollbar overlay for the "search" variant's result list —
  // matches the platform pattern used in TextInput and others.
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const hasOverflow = el.scrollHeight > el.clientHeight
    setOverflows(hasOverflow)
    if (hasOverflow) {
      const progress = el.scrollTop / (el.scrollHeight - el.clientHeight)
      const thumbRatio = el.clientHeight / el.scrollHeight
      setScrollState({ progress, thumbRatio })
    }
  }, [])

  useEffect(() => {
    if (variant === 'search') updateScroll()
  }, [variant, candidates, updateScroll])

  const wrapper = [
    'flex flex-col gap-[40px] items-center w-[390px]',
    className,
  ].filter(Boolean).join(' ')

  // ── Empty ───────────────────────────────────────────────────────────
  if (variant === 'empty') {
    return (
      <div className={wrapper}>
        <p className="text-sm-strong font-demibold text-black leading-[18px] text-center w-full">
          {emptyMessage}
        </p>
        <AddCandidateCta onClick={onAdd} />
      </div>
    )
  }

  // ── Search (scrollable long list) ───────────────────────────────────
  if (variant === 'search') {
    return (
      <div className={wrapper}>
        <div className="flex flex-col gap-[24px] items-start w-full">
          <SearchRow
            value={searchValue}
            onChange={onSearchChange}
            onClear={onSearchClear}
            onSubmit={onSearchSubmit}
            placeholder={searchPlaceholder}
          />

          {/* Scrollable result list — 208px viewport, custom scrollbar.
              Figma (node 16364:42967): list column is 382px wide inside a
              390px container; the 4px scrollbar sits flush right with a
              4px gap between the last row and the scrollbar track. */}
          <div className="relative w-full h-[208px]">
            <div
              ref={scrollRef}
              onScroll={updateScroll}
              className={[
                'absolute inset-0 overflow-y-auto scrollbar-hide',
                // 8px right reserve = 4px scrollbar + 4px gap
                overflows ? 'pr-[8px]' : '',
              ].join(' ')}
              style={{ scrollbarWidth: 'none' }}
            >
              <div className="flex flex-col gap-[16px] items-start w-full">
                {candidates.map((c) => (
                  <CandidateRow
                    key={c.id ?? c.label}
                    label={c.label}
                    onClick={() => {
                      c.onClick?.()
                      onSelect?.(c.id ?? c.label)
                    }}
                  />
                ))}
              </div>
            </div>
            {overflows && (
              // Wrapper is absolutely positioned so Scrollbar's baked-in
              // `relative` class doesn't fight our layout — matches the
              // pattern used by `TextInput`.
              <div className="absolute right-0 top-0 h-full flex items-stretch">
                <Scrollbar
                  thumbRatio={scrollState.thumbRatio}
                  scrollProgress={scrollState.progress}
                  className="h-full"
                />
              </div>
            )}
          </div>
        </div>
        <AddCandidateCta onClick={onAdd} />
      </div>
    )
  }

  // ── Selected (title + search showing pick + single result row) ─────
  if (variant === 'selected') {
    const result = candidates[0]
    return (
      <div className={wrapper}>
        <div className="flex flex-col gap-[24px] items-start w-full">
          <p className="text-sm-strong font-demibold text-black leading-[18px] text-center w-full">
            {title}
          </p>
          <SearchRow
            value={searchValue}
            onChange={onSearchChange}
            onClear={onSearchClear}
            onSubmit={onSearchSubmit}
            placeholder={searchPlaceholder}
          />
          {result && (
            <div className="flex flex-col items-start w-full">
              <CandidateRow
                label={result.label}
                onClick={() => {
                  result.onClick?.()
                  onSelect?.(result.id ?? result.label)
                }}
              />
            </div>
          )}
        </div>
        <AddCandidateCta onClick={onAdd} />
      </div>
    )
  }

  // ── List (default — plain list + add button) ────────────────────────
  return (
    <div className={wrapper}>
      <div className="flex flex-col gap-[16px] items-start w-full">
        {candidates.map((c) => (
          <CandidateRow
            key={c.id ?? c.label}
            label={c.label}
            onClick={() => {
              c.onClick?.()
              onSelect?.(c.id ?? c.label)
            }}
          />
        ))}
      </div>
      <AddCandidateCta onClick={onAdd} />
    </div>
  )
}
