/**
 * AddComment — Comment input field with @-mention dropdown
 * (Figma node 960-10239, 4 variants: Default / @ open / @ open typed /
 * Text and tagged).
 *
 * Layout:
 *   - 40px pear-bg author avatar on the left
 *   - Single-line input with a 1px black-50 underline (902px wide)
 *   - 32px pear-bg "@" trigger pinned top-right
 *   - When the input contains an active @-token (last token starts
 *     with "@"), a 902px white dropdown card opens beneath: sticky
 *     "Colleagues and Teams" header (Drop-1 shadow) + scrollable list
 *     of `UserRow` items, filtered live by the @-fragment. Right
 *     edge gets the canonical `Scrollbar` overlay when overflowing.
 *   - When the input has any value, a right-aligned action row is
 *     shown: secondary "Cancel" + primary "Comment". Empty value =
 *     just a disabled-looking grey "Comment" placeholder button.
 *
 * Reuses existing primitives:
 *   - `UserRow` for the dropdown rows (avatar + name + email)
 *   - `Avatar` (variant="big") for the dropdown member icons
 *   - `Button` for Cancel / Comment CTAs
 *   - `Scrollbar` for the panel overflow indicator
 *   - `TeamIcon` for team rows
 *
 * Props:
 *   author      { initials, name }   default: { initials: 'SD', name: 'Stella Davids' }
 *   placeholder string               default placeholder copy
 *   value       string               controlled value (optional)
 *   onChange    function(value)
 *   onSubmit    function(value)
 *   onCancel    function()
 *   people      Array<{ name, email?, initials?, kind? }>   mentionable directory
 *   className   string
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Avatar from './Avatar'
import Button from './Button'
import Scrollbar from './Scrollbar'
import { TeamIcon } from '../Icons'

const DEFAULT_PEOPLE = [
  { name: 'Alice Brown',                email: 'alice.brown@socialtalent.com',   initials: 'SD' },
  { name: 'Charlie Davis',              email: 'charlie.davis@socialtalent.com', initials: 'CD' },
  { name: 'Codelabs Test Core Team (core)', kind: 'team' },
  { name: 'George Harris',              email: 'george.harris@socialtalent.com', initials: 'GH' },
  { name: 'Isla Johnson',               email: 'isla.johnson@socialtalent.com',  initials: 'IJ' },
  { name: 'Liam King',                  email: 'liam.king@socialtalent.com',     initials: 'LK' },
  { name: 'Mia Nelson',                 email: 'mia.nelson@socialtalent.com',    initials: 'MN' },
  { name: 'Oliver Parker',              email: 'oliver.parker@socialtalent.com', initials: 'OP' },
]

// Returns the active @-fragment at the end of the string (e.g.
// `"hi @al"` → `"al"`), or `null` when there isn't one.
function activeMention(value) {
  if (!value) return null
  const match = /@([^\s@]*)$/.exec(value)
  return match ? match[1] : null
}

function PearAvatar({ initials, size = 40, fontSize = 16 }) {
  return (
    <div
      className="rounded-full bg-pear flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <span
        className="font-medium text-black leading-[20px] select-none"
        style={{ fontSize }}
      >
        {initials}
      </span>
    </div>
  )
}

function MentionTrigger({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Mention someone"
      className="rounded-full bg-pear flex items-center justify-center shrink-0 size-[32px] cursor-pointer"
    >
      <span className="font-demibold text-black text-sm-strong leading-[18px] select-none">
        @
      </span>
    </button>
  )
}

function PersonRow({ person, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(person)}
      className="flex items-center gap-5 px-4 py-2 rounded-[4px] bg-white hover:bg-frost transition-colors w-full text-left cursor-pointer"
    >
      {person.kind === 'team' ? (
        <span className="size-[40px] flex items-center justify-center shrink-0 text-black">
          <TeamIcon size={40} />
        </span>
      ) : (
        <Avatar variant="big" initials={person.initials} />
      )}

      <div className="flex flex-col gap-[2px] items-start min-w-0">
        <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
          {person.name}
        </p>
        {person.email && (
          <p className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
            {person.email}
          </p>
        )}
      </div>
    </button>
  )
}

export default function AddComment({
  author = { initials: 'SD', name: 'Stella Davids' },
  placeholder = 'Share a comment with your team and other colleagues in your company',
  value: controlledValue,
  onChange,
  onSubmit,
  onCancel,
  people = DEFAULT_PEOPLE,
  className = '',
}) {
  const [internal, setInternal] = useState('')
  const value = controlledValue ?? internal

  const setValue = useCallback((next) => {
    if (controlledValue === undefined) setInternal(next)
    onChange?.(next)
  }, [controlledValue, onChange])

  const fragment = activeMention(value)
  const isMentioning = fragment !== null

  // ── Filtered people list ──────────────────────────────────────────
  const filteredPeople = useMemo(() => {
    if (!isMentioning || !fragment) return people
    const f = fragment.toLowerCase()
    return people.filter((p) =>
      p.name.toLowerCase().includes(f) ||
      p.email?.toLowerCase().includes(f),
    )
  }, [people, fragment, isMentioning])

  // ── Inserting a mention replaces the active @-token with a tag ────
  const insertMention = useCallback((person) => {
    const tagToken = person.email
      ? `[${person.email}] `
      : `[${person.name}] `
    const next = value.replace(/@([^\s@]*)$/, tagToken)
    setValue(next)
  }, [value, setValue])

  // ── Scroll state for the dropdown panel ───────────────────────────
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
    updateScroll()
  }, [filteredPeople, isMentioning, updateScroll])

  // ── Render ────────────────────────────────────────────────────────
  const hasContent = value.length > 0

  return (
    <div
      className={`relative flex flex-col gap-[8px] items-end ${className}`}
      style={{ width: 902 }}
    >
      {/* Input row: avatar + text + underline + @ trigger */}
      <div className="flex gap-[12px] items-end w-full">
        <PearAvatar initials={author.initials} />

        <div className="flex flex-col gap-[6px] items-start flex-1 min-w-0 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent outline-none text-sm font-regular text-black leading-[18px] placeholder:text-black-50"
            // Account for the 32px @ button + a small gap so typed
            // text doesn't run under it
            style={{ paddingRight: 44 }}
          />
          <div className="h-px bg-black-50 self-stretch" />
        </div>
      </div>

      {/* @ trigger — pinned top-right of the input row */}
      <div className="absolute right-0 top-0">
        <MentionTrigger
          onClick={() => setValue(value + (value.endsWith(' ') || !value ? '@' : ' @'))}
        />
      </div>

      {/* Dropdown panel — outer wrapper holds the scrollbar overlay so
          it stays pinned to the right edge of the visible panel while
          the inner content scrolls. Auto-height up to 402px so few
          results render a snug panel with no scrollbar. */}
      {isMentioning && (
        <div
          className="relative w-full bg-white rounded-[10px] max-h-[402px] overflow-hidden"
          style={{ boxShadow: '0 0 10px 0 rgba(29,29,27,0.13)' }}
        >
          {/* Scrollable inner container — `overscroll-none` disables the
              rubber-band bounce when scrolling past either end. */}
          <div
            ref={scrollRef}
            onScroll={updateScroll}
            className="max-h-[402px] overflow-y-auto overscroll-none scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            {/* Sticky header — stays pinned while the rows scroll */}
            <div
              className="sticky top-0 z-10 h-[60px] bg-white flex items-center"
              style={{ boxShadow: '0 0 10px 0 rgba(29,29,27,0.13)' }}
            >
              <p className="pl-[46px] text-h4 font-demibold text-black leading-[21.9px]">
                Colleagues and Teams
              </p>
            </div>

            {/* List */}
            <div className="flex flex-col gap-[12px] px-[6px] pb-[12px]">
              {filteredPeople.map((p) => (
                <PersonRow
                  key={p.name}
                  person={p}
                  onSelect={insertMention}
                />
              ))}
            </div>
          </div>

          {/* Right-edge scrollbar overlay — sibling of the scroll
              container so it stays fixed while content scrolls. Only
              rendered when content overflows. */}
          {overflows && (
            <div className="absolute right-[4px] top-[64px] bottom-[4px] z-20 pointer-events-none">
              <Scrollbar
                thumbRatio={scrollState.thumbRatio}
                scrollProgress={scrollState.progress}
                className="h-full"
              />
            </div>
          )}
        </div>
      )}

      {/* Action row (only when text content; not while @-mentioning) */}
      {hasContent && !isMentioning && (
        <div className="flex gap-[24px] items-start">
          <Button
            variant="secondary"
            alt
            onClick={() => {
              setValue('')
              onCancel?.()
            }}
          >
            Cancel
          </Button>
          <Button onClick={() => onSubmit?.(value)}>Comment</Button>
        </div>
      )}

      {/* Empty-state placeholder Comment button (grey, non-CTA) */}
      {!hasContent && (
        <div
          aria-hidden="true"
          className="bg-black-10 rounded px-5 py-3 text-sm-strong font-demibold text-black leading-[18px]"
        >
          Comment
        </div>
      )}

    </div>
  )
}
