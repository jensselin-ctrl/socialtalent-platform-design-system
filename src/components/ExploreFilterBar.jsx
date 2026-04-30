/**
 * ExploreFilterBar — Explore page filter + search header (Figma node
 * 16054-41296 "Explore filter 2.0", 16 variants = 2 modes × 8 panels).
 *
 * 1280px white card with 24px padding. Top: 410px `SearchInput` for content
 * search. Below: a 1216px filter-row stack:
 *
 *   • Less mode (default) — single row of 5 triggers (Sort / Skills /
 *     Presenters / AI activities / Content type) + a "+" toggle, Apply on
 *     the right.
 *   • More mode — same first row + a SECOND row containing Levels and
 *     Created by. Apply CTA is right-aligned and vertically centred against
 *     the two-row stack (Figma).
 *
 * Selection-aware closed state:
 *   Every trigger forwards its current selection size to
 *   `ExploreFilterDropdown`'s `count` prop. When closed AND count > 0, the
 *   trigger renders the canonical "filter applied" affordance — lime
 *   `AlertBadge` next to the chevron, matching `Dropdown` / `FilterDropdown`.
 *
 * Apply lifecycle:
 *   • No filters selected → "sleep" pill (Figma's `bg-black-10` resting
 *     state) — non-interactive, communicates "nothing to apply".
 *   • Any filter selected → reuses the canonical `FilterApply` organism
 *     (`state="apply"` / `loading` / `clear` / `apply-and-clear`), so the
 *     lifecycle is identical to every other filter bar on the platform.
 *
 * Atomic composition:
 *   `SearchInput` + `ExploreFilterDropdown` + `Checkbox` + `RadioButton`
 *   + `FilterApply`. No new visuals beyond the inline +/- icon (1 px ocean
 *   strokes — same trick the canonical Apply badge uses).
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import SearchInput from './SearchInput'
import ExploreFilterDropdown from './ExploreFilterDropdown'
import Checkbox from './Checkbox'
import RadioButton from './RadioButton'
import FilterApply from './FilterApply'
import Scrollbar from './Scrollbar'
import IconActionButton from './IconActionButton'
import { AddIcon } from '../Icons'

// Bare minus glyph (1px stroke, 20×20 viewBox) — pairs with `AddIcon`'s
// bare "+" so the more/less toggle reads symmetrically. Figma uses two
// raw 1px strokes for these icons (vector59 + vector60), no circle —
// `RemoveIcon` from the icon library wraps the minus in a circle, so we
// inline a plain stroke instead to match the design exactly.
function MinusGlyph({ size = 20, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 10 H18" stroke={color} strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

// Panel max-height — same 386px rule that `DropdownList` applies.
const PANEL_MAX_HEIGHT = 386

/**
 * ScrollPanel — drop-in body for `ExploreFilterDropdown` when the content
 * may exceed the platform's 386 px panel cap. Mirrors the canonical
 * `FilterDropdown` MultiPanel pattern exactly:
 *
 *   - Outer wrapper fills the panel and is the positioning context for
 *     the absolute scrollbar (`relative h-full`).
 *   - Inner viewport handles `overflow-y-auto` + `.scrollbar-hide` so the
 *     native browser bar doesn't collide with the overlay. Padding lives
 *     inside the viewport so scrolled content has breathing room.
 *   - Platform `Scrollbar` is overlaid at `right-[4px] top-[4px] bottom-[4px]`
 *     — 4 px inset from the panel border on all sides, per the canonical
 *     scrollbar geometry documented for every other dropdown panel
 *     (`DropdownList`, `CalendarDropdown`, `AiChatSidebar`, `FilterDropdown`
 *     multi-select, `TextInput` textarea, `HiringBlock.List`).
 *
 * Pair with `panelClassName="p-0"` on the parent `ExploreFilterDropdown`
 * so the panel becomes a bare bordered box and ScrollPanel owns the
 * padding — keeps the 4 px scrollbar inset measured from the panel's
 * border, not from a nested padding box.
 */
function ScrollPanel({ children, height = PANEL_MAX_HEIGHT, padding = 'px-[24px] py-[24px]' }) {
  const ref = useRef(null)
  const [scroll, setScroll] = useState({ progress: 0, thumbRatio: 1, overflows: false })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const overflows = el.scrollHeight > el.clientHeight + 1
    setScroll({
      overflows,
      thumbRatio: overflows ? el.clientHeight / el.scrollHeight : 1,
      progress: overflows ? el.scrollTop / (el.scrollHeight - el.clientHeight) : 0,
    })
  }, [])

  useEffect(() => { update() }, [update, children])

  return (
    <div className="relative" style={{ height }}>
      <div
        ref={ref}
        onScroll={update}
        className={`h-full overflow-y-auto scrollbar-hide ${padding} pr-[16px]`}
        style={{ scrollbarWidth: 'none' }}
      >
        {children}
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

// ---- Default option data (Figma 16054-41296) -------------------------------
const DEFAULT_SORT_OPTIONS = ['Newest', 'Duration']

// Skills are organised as 4 visual columns; each column is an ordered list
// of { title, options } groups so we can stack two groups in a single column
// (matches the Figma exactly — col 1 has Recruiting + Talent advisory,
// col 2 has Recruiting cont. + Hiring process, etc.).
const DEFAULT_SKILLS_COLUMNS = [
  [
    { title: 'Recruiting', options: [
      'Candidate Attraction', 'Candidate Experience', 'Engaging Talent',
      'Hiring with AI', 'Industry Expertise', 'Sourcing Talent',
      'Staffing', 'Recruiting Leadership',
    ]},
    { title: 'Talent advisory', options: ['Consulting Skills'] },
  ],
  [
    { title: '', options: [
      'Negotiation', 'Recruiting Operations', 'Screening & Shortlisting',
      'Talent Advisor', 'Talent Strategy',
    ]},
    { title: 'Hiring process', options: [
      'Hiring Criteria', 'Partnering with Recruiting',
      'Interview Ethics & Legal', 'Hiring Manager Strategy',
    ]},
  ],
  [
    { title: 'Interviewing', options: [
      'Competency Based Interviewing', 'Declining Candidates',
      'Evaluating Candidates', 'Interview Feedback',
      'Making Hiring Decisions', 'Situational Interviewing',
    ]},
    { title: 'Inclusive hiring', options: [
      'Career Coaching', 'Managing My Career', 'Personal Development',
    ]},
  ],
  [
    { title: 'Leadership', options: [
      'Career Coaching', 'Collaboration', 'Communication',
      'Empowering Teams', 'Leading Hybrid Teams', 'Results Orientation',
      'Team Strategy', 'Culture & Values', 'Interpersonal Skills',
      'Onboarding New Hires',
    ]},
  ],
]

// Presenters are bucketed A-Z; we lay them out into 4 columns of letter
// groups in the panel.
const DEFAULT_PRESENTER_GROUPS = [
  { letter: 'A', names: ['Aidan Wood', 'Aimee Bateman', 'Alex Merry', 'Alison Daley', 'Andrew MacAskill', 'Andy Coley', 'Angie Verros', 'Anjana Sreedevi', 'Anna Brant', 'Annie Boneta', 'Ayub Shaikh'] },
  { letter: 'B', names: [] },
  { letter: 'E', names: ['Ed Nathanson', 'Bohmond'] },
  { letter: 'F', names: ['Feargus Young', 'Fiona Opperman'] },
  { letter: 'G', names: ['Gerry Crispin', 'Gillian Russel', 'Glenn Farrell', 'Google Dave Hazelhurst', 'Greg Savage'] },
  { letter: 'H', names: [] },
  { letter: 'K', names: ['Kachi Okoronkwo', 'Karin Childress', 'Kate Mcdaid', 'Kelley Gissane', 'Khalid Hamza', 'Kingsley Aikins', 'Kyree ‘Mario’ Crawley'] },
  { letter: 'L', names: ['Lars Schmidt', 'Lianne Weaver', 'Linda Jonas', 'Lisa Luxx'] },
  { letter: 'R', names: ['Rebecca Jones', 'Roopesh Panchasra'] },
  { letter: 'S', names: ['Salma El Wardany', 'Sarah Rennie', 'Shane Gray', 'Shauna Carrik', 'Shola Kaye', 'Simon Haigh', 'Simon Mullins', 'Stacy Donovan Zapar', 'Stephanie Ngufor'] },
]

const DEFAULT_CONTENT_TYPES = ['Learning path', 'Mission', 'Course']
const DEFAULT_LEVELS = ['Fundamentals', 'Informative', 'Advanced', 'Expert']
const DEFAULT_CREATED_BY = ['Social Talent', 'Users']

// ---- Helpers ----------------------------------------------------------------
const toggle = (arr, value) =>
  arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]

// More / Less filter toggle — canonical `IconActionButton` (lime hover bg
// + ocean tooltip, same affordance the rest of the platform uses for icon
// triggers). Tooltip text mirrors the Figma component-name spec —
// "More filters" (collapsed → expand) / "Less filters" (expanded → collapse).
function MoreToggle({ expanded, onClick }) {
  return (
    <IconActionButton
      icon={expanded ? <MinusGlyph size={20} /> : <AddIcon size={20} />}
      label={expanded ? 'Less filters' : 'More filters'}
      onClick={onClick}
    />
  )
}

// "Sleep" Apply pill — non-interactive Figma-default state when no filters
// have been selected yet. Uses `bg-black-10` so it reads as inactive against
// the white card.
function ApplySleep({ label = 'Apply' }) {
  return (
    <div className="flex items-start">
      <span
        aria-disabled="true"
        className="bg-black-10 text-black text-sm-strong font-demibold leading-[18px] rounded-[4px] px-[20px] py-[12px] cursor-not-allowed select-none"
      >
        {label}
      </span>
    </div>
  )
}

// ---- Component --------------------------------------------------------------
export default function ExploreFilterBar({
  // Search
  searchValue: searchProp,
  defaultSearchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search for content',

  // Mode toggle
  more: moreProp,
  defaultMore = false,
  onMoreChange,

  // Sort (single-select)
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  sortOptions = DEFAULT_SORT_OPTIONS,

  // Skills (multi)
  skills: skillsProp,
  defaultSkills = [],
  onSkillsChange,
  skillsColumns = DEFAULT_SKILLS_COLUMNS,

  // Presenters (multi)
  presenters: presentersProp,
  defaultPresenters = [],
  onPresentersChange,
  presenterGroups = DEFAULT_PRESENTER_GROUPS,

  // AI activities (single boolean)
  aiActivities: aiProp,
  defaultAiActivities = false,
  onAiActivitiesChange,
  aiActivitiesCount = 4,

  // Content type (multi)
  contentTypes: contentProp,
  defaultContentTypes = [],
  onContentTypesChange,
  contentTypeOptions = DEFAULT_CONTENT_TYPES,

  // Levels (multi) — More mode
  levels: levelsProp,
  defaultLevels = [],
  onLevelsChange,
  levelsOptions = DEFAULT_LEVELS,

  // Created by (multi) — More mode
  createdBy: createdByProp,
  defaultCreatedBy = [],
  onCreatedByChange,
  createdByOptions = DEFAULT_CREATED_BY,

  // Search suggestions — `SearchLearningBlock`'s "Typing with suggestions"
  // variant. Pool of strings filtered against the current search value;
  // panel hides once the user picks one (committed) and reappears as soon
  // as they type something that doesn't match the committed value.
  searchSuggestions = [],
  onSearchSuggestionClick,

  // Apply lifecycle. When `applyState` is omitted the bar runs the full
  // state machine internally:
  //   • idle, no pending change, no applied filters → 'sleep'
  //   • idle, pending change, no applied filters    → 'apply'
  //   • idle, pending change, applied filters       → 'apply-and-clear'
  //   • idle, no pending change, applied filters    → 'clear'
  //   • mid-Apply click                             → 'loading' (~600 ms)
  // A "pending change" means the current filter / search values differ from
  // the last-applied snapshot. Typing in the search field counts.
  applyState,           // 'sleep' | 'apply' | 'loading' | 'clear' | 'apply-and-clear'
  onApply,
  onClear,
  loadingMs = 600,      // duration of the loading state before flipping to clear
  applyLabel = 'Apply',

  width = 1280,
  className = '',
}) {
  // Controlled / uncontrolled state plumbing — same shape per filter so
  // consumers can controlle any subset of them.
  const useField = (prop, def) => {
    const [internal, setInternal] = useState(def)
    const value = prop !== undefined ? prop : internal
    return [value, (next, onChange) => {
      if (prop === undefined) setInternal(next)
      onChange?.(next)
    }]
  }

  const [search, setSearchInternal] = useField(searchProp, defaultSearchValue)
  // `committedSearch` mirrors the `SearchLearningBlock` "Applied" variant —
  // once a suggestion is picked we stop showing the panel until the user
  // types something different from the committed value.
  const [committedSearch, setCommittedSearch] = useState(null)
  const setSearch = (v) => {
    setSearchInternal(v, onSearchChange)
    if (committedSearch !== null && v !== committedSearch) {
      setCommittedSearch(null)
    }
  }

  const [more, setMoreInternal] = useField(moreProp, defaultMore)
  const setMore = (v) => setMoreInternal(v, onMoreChange)

  const [sort, setSortInternal] = useField(sortProp, defaultSort)
  const setSort = (v) => setSortInternal(v, onSortChange)

  const [skills, setSkillsInternal] = useField(skillsProp, defaultSkills)
  const setSkills = (v) => setSkillsInternal(v, onSkillsChange)

  const [presenters, setPresentersInternal] = useField(presentersProp, defaultPresenters)
  const setPresenters = (v) => setPresentersInternal(v, onPresentersChange)

  const [ai, setAiInternal] = useField(aiProp, defaultAiActivities)
  const setAi = (v) => setAiInternal(v, onAiActivitiesChange)

  const [contentTypes, setContentTypesInternal] = useField(contentProp, defaultContentTypes)
  const setContentTypes = (v) => setContentTypesInternal(v, onContentTypesChange)

  const [levels, setLevelsInternal] = useField(levelsProp, defaultLevels)
  const setLevels = (v) => setLevelsInternal(v, onLevelsChange)

  const [createdBy, setCreatedByInternal] = useField(createdByProp, defaultCreatedBy)
  const setCreatedBy = (v) => setCreatedByInternal(v, onCreatedByChange)

  // Per-trigger selection counts → drive the closed-with-selection badge.
  const sortCount = sort ? 1 : 0
  const skillsCount = skills.length
  const presentersCount = presenters.length
  const aiCount = ai ? 1 : 0
  const contentCount = contentTypes.length
  const levelsCount = levels.length
  const createdByCount = createdBy.length

  const totalSelected =
    sortCount + skillsCount + presentersCount + aiCount +
    contentCount + levelsCount + createdByCount

  // ---- Apply lifecycle state machine -------------------------------------
  // `applied` is the snapshot of values committed by the last Apply click.
  // Anything different from this snapshot is a pending change → activates
  // Apply. Search text is included so typing in the search field also
  // activates the CTA.
  const emptySnapshot = {
    search: '', sort: null, skills: [], presenters: [],
    ai: false, contentTypes: [], levels: [], createdBy: [],
  }
  const [applied, setApplied] = useState(emptySnapshot)
  const [loading, setLoading] = useState(false)

  // Shallow equality covering arrays + scalars. `JSON.stringify` is fine
  // here — the snapshots are tiny and only run once per render.
  const currentSnapshot = {
    search, sort, skills, presenters, ai, contentTypes, levels, createdBy,
  }
  const isPendingChange =
    JSON.stringify(currentSnapshot) !== JSON.stringify(applied)
  const hasAnyApplied =
    applied.search !== '' || applied.sort !== null ||
    applied.skills.length > 0 || applied.presenters.length > 0 ||
    applied.ai || applied.contentTypes.length > 0 ||
    applied.levels.length > 0 || applied.createdBy.length > 0

  const autoApplyState = loading
    ? 'loading'
    : isPendingChange
      ? (hasAnyApplied ? 'apply-and-clear' : 'apply')
      : (hasAnyApplied ? 'clear' : 'sleep')

  // External override wins over the machine — lets parents drive their own
  // server-side loading flow if needed.
  const effectiveApplyState = applyState ?? autoApplyState

  const handleApply = () => {
    setLoading(true)
    onApply?.(currentSnapshot)
    // Brief loading state, then commit the snapshot so the CTA flips to
    // Clear (or Apply-and-Clear once the user changes something else).
    window.setTimeout(() => {
      setApplied(currentSnapshot)
      setLoading(false)
    }, loadingMs)
  }

  const handleClear = () => {
    // Reset every filter + search to its initial empty value, then snapshot
    // an empty applied state so the CTA returns to Sleep.
    setSearch('')
    setSort(null)
    setSkills([])
    setPresenters([])
    setAi(false)
    setContentTypes([])
    setLevels([])
    setCreatedBy([])
    setApplied(emptySnapshot)
    onClear?.()
  }

  return (
    <div
      className={`bg-white rounded-[20px] p-[24px] flex flex-col gap-[24px] ${className}`}
      style={{ width }}
    >
      {/* Search row — typing reveals the canonical "Typing with
          suggestions" panel as an absolute overlay below the field,
          mirroring `SearchLearningBlock`'s autocomplete panel and
          matching the same overlay convention every dropdown panel in
          this bar uses (`top-full mt-[4px] z-30`). Floating instead of
          in-flow keeps the card height stable — the panel hovers over
          the filter row underneath without pushing it down. The panel
          hides when the user picks a suggestion (committed) and
          reappears as soon as they type something different. */}
      <div className="relative w-[410px]">
        <SearchInput
          value={search}
          onChange={setSearch}
          onClear={() => { setSearch(''); setCommittedSearch(null) }}
          placeholder={searchPlaceholder}
          className="!w-full"
        />

        {(() => {
          const q = search.trim().toLowerCase()
          const showSuggestions =
            q.length > 0 &&
            search !== committedSearch &&
            Array.isArray(searchSuggestions) &&
            searchSuggestions.length > 0
          if (!showSuggestions) return null
          const matches = searchSuggestions.filter((s) =>
            s.toLowerCase().includes(q)
          )
          if (matches.length === 0) return null
          return (
            <div
              className="absolute left-0 right-0 top-full mt-[4px] z-30 bg-white rounded-[5px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] p-[24px] flex flex-col items-start"
              role="listbox"
            >
              {matches.map((s, i) => (
                <button
                  key={`${s}-${i}`}
                  type="button"
                  role="option"
                  onClick={() => {
                    setSearch(s)
                    setCommittedSearch(s)
                    onSearchSuggestionClick?.(s)
                  }}
                  className="w-full flex items-center px-[20px] py-[12px] rounded-[10px] bg-white hover:bg-frost transition-colors text-left"
                >
                  <span className="text-sm-strong font-demibold text-black leading-[18px]">
                    {s}
                  </span>
                </button>
              ))}
            </div>
          )
        })()}
      </div>

      {/* Filter rows + Apply. The triggers are stacked vertically inside
          one column so the More variant naturally drops Levels + Created
          by onto a second row. Apply CTA stays right-aligned, centred
          against the column. */}
      <div className="flex items-center justify-between gap-[24px] w-full">
        <div className="flex flex-col gap-[8px] flex-1">
          {/* Row 1 — always visible */}
          <div className="flex items-center gap-[8px]">
            {/* Sort — radio list */}
            {/* Sort — 120px renders the Figma default's `gap-[42px]`
                visible spacing exactly (label 28 + 42 + chevron 18 + 32
                padding ≈ 120) and absorbs the lime badge in the selected
                state without resizing. */}
            <ExploreFilterDropdown
              label="Sort"
              count={sortCount}
              width={120}
              panelWidth={183}
            >
              <div className="flex flex-col gap-[16px]">
                {sortOptions.map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-[8px] cursor-pointer"
                  >
                    <RadioButton
                      checked={sort === opt}
                      onChange={() => setSort(opt)}
                      name="explore-sort"
                      value={opt}
                    />
                    <span className="text-xs font-medium leading-[14px] text-black">
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </ExploreFilterDropdown>

            {/* Skills — 4 columns × stacked groups. Trigger fixed at
                132px per Figma node 16058-2515. */}
            <ExploreFilterDropdown
              label="Skills"
              count={skillsCount}
              width={132}
              panelWidth={1024}
              panelClassName="px-[24px] py-[24px]"
            >
              <div className="flex gap-[24px]">
                {skillsColumns.map((column, i) => (
                  <div key={i} className="flex flex-col gap-[24px] w-[232px]">
                    {column.map((group, gi) => (
                      <div key={gi} className="flex flex-col gap-[16px]">
                        {group.title && (
                          <p className="text-sm-strong font-demibold leading-[18px] text-black">
                            {group.title}
                          </p>
                        )}
                        <div className="flex flex-col gap-[16px]">
                          {group.options.map((opt) => (
                            <Checkbox
                              key={opt}
                              checked={skills.includes(opt)}
                              onChange={() => setSkills(toggle(skills, opt))}
                              label={opt}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </ExploreFilterDropdown>

            {/* Presenters — A-Z grouped into 4 columns. List always exceeds
                386px so the panel hands control to `ScrollPanel`, which
                renders padding + an overlay `Scrollbar` 4px from the
                panel's border (canonical scrollbar geometry). */}
            <ExploreFilterDropdown
              label="Presenters"
              count={presentersCount}
              width={171}
              panelWidth={1024}
              panelClassName="p-0"
            >
              <ScrollPanel>
                <div className="flex gap-[24px]">
                  {[0, 1, 2, 3].map((col) => (
                    <div key={col} className="flex flex-col gap-[16px] w-[232px]">
                      {presenterGroups
                        .filter((_, i) => i % 4 === col)
                        .map(({ letter, names }) => (
                          <div key={letter} className="flex flex-col gap-[16px]">
                            <p className="text-sm-strong font-demibold leading-[18px] text-black">
                              {letter}
                            </p>
                            {names.map((n) => (
                              <Checkbox
                                key={n}
                                checked={presenters.includes(n)}
                                onChange={() =>
                                  setPresenters(toggle(presenters, n))
                                }
                                label={n}
                              />
                            ))}
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              </ScrollPanel>
            </ExploreFilterDropdown>

            {/* AI activities — single inline checkbox */}
            {/* AI activities — 178px keeps the Figma `gap-[42px]` resting
                spacing and absorbs the badge without resizing in the
                selected state. */}
            <ExploreFilterDropdown
              label="AI activities"
              count={aiCount}
              width={178}
              panelWidth={260}
            >
              <Checkbox
                checked={ai}
                onChange={(e) => setAi(e.target.checked)}
                label={`Show only content with ${aiActivitiesCount} activities`}
              />
            </ExploreFilterDropdown>

            {/* Content type */}
            {/* Content type — 178px keeps the Figma `gap-[42px]` resting
                spacing and absorbs the badge without resizing in the
                selected state. */}
            <ExploreFilterDropdown
              label="Content type"
              count={contentCount}
              width={178}
              panelWidth={170}
            >
              <div className="flex flex-col gap-[16px]">
                {contentTypeOptions.map((opt) => (
                  <Checkbox
                    key={opt}
                    checked={contentTypes.includes(opt)}
                    onChange={() => setContentTypes(toggle(contentTypes, opt))}
                    label={opt}
                  />
                ))}
              </div>
            </ExploreFilterDropdown>

            <MoreToggle expanded={more} onClick={() => setMore(!more)} />
          </div>

          {/* Row 2 — More mode only. Levels + Created by */}
          {more && (
            <div className="flex items-center gap-[8px]">
              <ExploreFilterDropdown
                label="Levels"
                count={levelsCount}
                width={138}
                panelWidth={170}
              >
                <div className="flex flex-col gap-[16px]">
                  {levelsOptions.map((opt) => (
                    <Checkbox
                      key={opt}
                      checked={levels.includes(opt)}
                      onChange={() => setLevels(toggle(levels, opt))}
                      label={opt}
                    />
                  ))}
                </div>
              </ExploreFilterDropdown>

              <ExploreFilterDropdown
                label="Created by"
                count={createdByCount}
                width={172}
                panelWidth={170}
              >
                <div className="flex flex-col gap-[16px]">
                  {createdByOptions.map((opt) => (
                    <Checkbox
                      key={opt}
                      checked={createdBy.includes(opt)}
                      onChange={() => setCreatedBy(toggle(createdBy, opt))}
                      label={opt}
                    />
                  ))}
                </div>
              </ExploreFilterDropdown>
            </div>
          )}
        </div>

        {/* Apply lifecycle — sleep when nothing's selected/changed,
            otherwise the canonical FilterApply organism handles
            apply / loading / clear / apply-and-clear. Click handlers
            below run the internal state machine (loading delay, applied
            snapshot, full reset on Clear). */}
        {effectiveApplyState === 'sleep' ? (
          <ApplySleep label={applyLabel} />
        ) : (
          <FilterApply
            state={effectiveApplyState}
            onApply={handleApply}
            onClear={handleClear}
          />
        )}
      </div>
    </div>
  )
}
