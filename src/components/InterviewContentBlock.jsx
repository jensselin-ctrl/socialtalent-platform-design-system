/**
 * InterviewContentBlock — Interview-plan helper content pills
 * (Figma node 12574-11296 "ContentBlocksHiringHelper", 15 variants).
 *
 * Four semantic types share the same rounded 5px pill shell:
 *
 *   type           Background   Default icon         Body
 *   ────────────   ──────────   ──────────────────   ───────────────────────────
 *   "question"     bg-pear      `ReflectionIcon`     Numbered list item (question text)
 *   "followUp"     bg-frost     `ReflectionIcon`     Bulleted list of follow-up items
 *   "aiSummary"    bg-frost     `AiPoweredIcon`      Summary paragraph(s)
 *   "myNotes"      bg-black-5   `EditPencilIcon`     Textarea of candidate notes
 *
 * Size axis — only applies to `question` / `followUp`:
 *   "small" → 295px compact pill, icon + list on a single row.
 *   "big"   → 487px card with a header row (icon + title + optional
 *             edit actions) and the list below.
 *
 * State axis — flags that transform the big card's body / actions:
 *   loading    Replaces the body with an 80px `LoadSpinner`.
 *   empty      `aiSummary` only — renders the "no transcript" copy.
 *   edit       `question` / `followUp` big only — renders a trailing
 *              `Modify` IconActionButton in the header.
 *   undo       `question` / `followUp` big only — also renders an
 *              `Undo` IconActionButton before Modify.
 *   scroll     `aiSummary` only — wraps the body in a 300px
 *              (or `maxHeight`) scroll viewport with the platform
 *              `Scrollbar` overlay (same pattern as TextInput
 *              textarea + HiringBlock.List).
 *
 * Atomic composition — reuses:
 *   `IconActionButton` — Modify / Undo header buttons (20px icons
 *                        inside the canonical 28px lime-hover slot).
 *   `LoadSpinner`      — 80px spinner used by loading states.
 *   `TextInput`        — `type="textarea"` for the My notes body.
 *   `Scrollbar`        — overlay on the AI summary scroll variant.
 *   Icons              — `ReflectionIcon`, `AiPoweredIcon`,
 *                        `EditPencilIcon`, `ResetIcon` (mirrored
 *                        for the undo arrow).
 *
 * Props:
 *   type              "question" | "followUp" | "aiSummary" | "myNotes"
 *                                                  default: "question"
 *   size              "small" | "big"              default: "big"
 *
 *   // question
 *   number            number                       default: 1 — ordered-list number
 *   question          string                       — question body
 *
 *   // followUp
 *   items             string[]                     — bulleted follow-up lines
 *
 *   // aiSummary
 *   summary           ReactNode                    — the summary paragraph(s)
 *   empty             boolean                      — render the "no transcript" empty state
 *   scroll            boolean                      — enable the 300px scroll viewport
 *   maxHeight         number                       default: 300 — scroll viewport height
 *
 *   // myNotes
 *   notes             string                       — textarea value (controlled)
 *   onNotesChange     function(next)               — textarea change handler
 *
 *   // big-card header actions (question / followUp only)
 *   edit              boolean                      default: false — render Modify button
 *   undo              boolean                      default: false — render Undo + Modify
 *   onEdit            function                     — Modify click
 *   onUndo            function                     — Undo click
 *
 *   // shared
 *   loading           boolean                      — replace body with LoadSpinner
 *   className         string
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import IconActionButton from './IconActionButton'
import LoadSpinner from './LoadSpinner'
import TextInput from './TextInput'
import Scrollbar from './Scrollbar'
import {
  ReflectionIcon,
  AiPoweredIcon,
  EditPencilIcon,
  AiEditIcon,
  ResetIcon,
} from '../Icons'

/* ─── shell helpers ─────────────────────────────────────────────── */

const BG = {
  question: 'bg-pear',
  followUp: 'bg-frost',
  aiSummary: 'bg-frost',
  myNotes: 'bg-black-5',
}

const SIZE = {
  big: 'w-[487px] flex-col gap-[6px] px-[24px] py-[16px] items-start',
  // Small pill — only used by question / followUp. Compact row (icon
  // + list inline) with 295px fixed width and tighter padding.
  small: 'w-[295px] gap-[8px] items-start justify-center',
}

// Headings per type — rendered in the big-card header row alongside
// the lead icon.
const TITLE = {
  question: (number = 1) => `${number}. Question`,
  followUp: 'Follow up questions',
  aiSummary: 'Summary',
  myNotes: 'My notes',
}

// Lead icon per type — shown in the big-card header and (for
// question / followUp) inside the small-pill variant.
function LeadIcon({ type }) {
  if (type === 'aiSummary') return <AiPoweredIcon size={20} />
  if (type === 'myNotes') return <EditPencilIcon size={20} />
  return <ReflectionIcon size={20} />
}

/* ─── component ─────────────────────────────────────────────────── */

export default function InterviewContentBlock({
  type = 'question',
  size = 'big',

  // question
  number = 1,
  question = '',

  // followUp
  items = [],

  // aiSummary
  summary = '',
  empty = false,
  scroll = false,
  maxHeight = 300,

  // myNotes
  notes = '',
  onNotesChange,

  // big-card header actions
  edit = false,
  undo = false,
  onEdit,
  onUndo,

  loading = false,
  className = '',
}) {
  const isSmall = size === 'small' && (type === 'question' || type === 'followUp')

  // ── Small pill (question / followUp only) ────────────────────────
  // Compact row — lead icon + list, no header. Padding differs between
  // question (px-12 py-16) and followUp (p-12) per Figma.
  if (isSmall) {
    return (
      <div
        className={[
          'flex rounded-[5px]',
          BG[type],
          SIZE.small,
          type === 'question' ? 'px-[12px] py-[16px]' : 'p-[12px]',
          className,
        ].join(' ')}
      >
        <span className="inline-flex size-[20px] items-center justify-center text-black shrink-0">
          <LeadIcon type={type} />
        </span>
        <div className="flex-1 min-w-0">
          {type === 'question'
            ? <QuestionList number={number} question={question} size="small" />
            : <FollowUpList items={items} size="small" />}
        </div>
      </div>
    )
  }

  // ── Big card (all types) ─────────────────────────────────────────
  const showHeader = !loading || type !== 'question' // question + loading hides header; others keep it
  // Actually per Figma: both question-load and followUp-load variants
  // hide the header entirely, aiSummary keeps it. Simplify: only show
  // header when the variant expects it.
  const hideHeaderDuringLoad = loading && (type === 'question' || type === 'followUp')

  return (
    <div className={`flex rounded-[5px] ${BG[type]} ${SIZE.big} ${className}`}>
      {!hideHeaderDuringLoad && (
        <Header
          type={type}
          number={number}
          edit={edit}
          undo={undo}
          onEdit={onEdit}
          onUndo={onUndo}
        />
      )}

      {/* Body — per-type branch. Loading replaces with 80px spinner. */}
      {loading ? (
        <CenteredSpinner />
      ) : type === 'question' ? (
        <p className="text-xs font-regular leading-[14px] text-black w-full">
          {question}
        </p>
      ) : type === 'followUp' ? (
        <FollowUpList items={items} size="big" />
      ) : type === 'aiSummary' ? (
        <AiSummaryBody
          summary={summary}
          empty={empty}
          scroll={scroll}
          maxHeight={maxHeight}
        />
      ) : (
        // myNotes — reuses the canonical `TextInput` input-field with
        // `type="textarea"`. `width="100%"` overrides the default 628px
        // wrapper width so the textarea stretches inside the 487px card
        // (487 - 48px horizontal padding = 439px content width).
        // Controlled when `onNotesChange` is supplied.
        <TextInput
          type="textarea"
          value={notes}
          onChange={onNotesChange ?? (() => {})}
          minHeight={120}
          width="100%"
        />
      )}
    </div>
  )
}

/* ─── sub-pieces ────────────────────────────────────────────────── */

// Big-card header row — lead icon + 14px DemiBold title on the left;
// Modify + Undo actions (when requested) right-aligned.
function Header({ type, number, edit, undo, onEdit, onUndo }) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex gap-[8px] items-center shrink-0">
        <span className="inline-flex size-[20px] items-center justify-center text-black shrink-0">
          <LeadIcon type={type} />
        </span>
        <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
          {type === 'question' ? TITLE.question(number) : TITLE[type]}
        </p>
      </div>

      {(edit || undo) && (
        // Modify + Undo both render as `IconActionButton` — the canonical
        // lime-bg-on-hover icon slot with tooltip above. Per Figma:
        //   Modify → `AiEditIcon` (pencil + sparkle) with "Modify" tooltip.
        //   Undo   → `ResetIcon` (plain reset arrow) with "Undo changes"
        //            tooltip — no mirroring; the reset glyph IS the undo
        //            affordance in this platform's icon set.
        <div className="flex gap-[16px] items-center shrink-0">
          {undo && (
            <IconActionButton
              icon={<ResetIcon size={20} />}
              label="Undo changes"
              onClick={onUndo}
            />
          )}
          <IconActionButton
            icon={<AiEditIcon size={20} />}
            label="Modify"
            onClick={onEdit}
          />
        </div>
      )}
    </div>
  )
}

// Numbered list item used by the big question card + small question
// pill. A single `<li>` inside a `<ol start={number}>` so the native
// browser numbering matches whatever `number` the parent asked for.
function QuestionList({ number, question, size }) {
  const textSize = size === 'small'
    ? 'text-xs font-demibold leading-[14px]'
    : 'text-xs font-demibold leading-[14px]'
  return (
    <ol start={number} className={`list-decimal pl-[18px] text-black ${textSize}`}>
      <li>{question}</li>
    </ol>
  )
}

// Bulleted list of follow-up questions. Same markup for small + big;
// small uses it in the flex row, big uses it below the header.
function FollowUpList({ items = [], size }) {
  return (
    <ul className={`list-disc pl-[18px] text-black text-xs font-regular leading-[14px] ${size === 'big' ? 'w-full' : ''}`}>
      {items.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  )
}

// Centred `LoadSpinner`. Figma's "Load spinner" frame is 80×80 but
// the inner rotating glyph is inset 33.33% (~27px). Our LoadSpinner
// component renders the spinning glyph directly (no outer bounding
// frame), so we size it at 40px — comfortably visible, cycles emerald
// ↔ ocean via the `spin-color` animation, and stays in proportion
// with the card's padding. Vertical padding keeps the block height
// balanced across all three loading backgrounds (pear / frost).
function CenteredSpinner() {
  return (
    <div className="w-full flex items-center justify-center py-[16px]">
      <LoadSpinner size={40} />
    </div>
  )
}

/* ─── AI summary body — default / empty / scroll ─────────────────── */

function AiSummaryBody({ summary, empty, scroll, maxHeight }) {
  if (empty) {
    return (
      <div className="w-full flex items-center">
        <p className="text-xs font-regular leading-[14px] text-black w-full">
          There is no available transcript for this interview.
        </p>
      </div>
    )
  }

  if (!scroll) {
    return (
      <div className="w-full text-xs font-regular leading-[14px] text-black whitespace-pre-wrap">
        {summary}
      </div>
    )
  }

  return <ScrollingSummary summary={summary} maxHeight={maxHeight} />
}

// Scroll viewport for long AI summaries. Mirrors the existing pattern
// used in `HiringBlock.List` / `AiChatSidebar` / `TextInput` textarea:
// a `scrollbar-hide` scroll container + absolutely positioned
// `Scrollbar` overlay on the right.
function ScrollingSummary({ summary, maxHeight }) {
  const scrollRef = useRef(null)
  const [scroll, setScroll] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const hasOverflow = el.scrollHeight > el.clientHeight
    setOverflows(hasOverflow)
    if (hasOverflow) {
      const progress = el.scrollTop / (el.scrollHeight - el.clientHeight)
      const thumbRatio = el.clientHeight / el.scrollHeight
      setScroll({ progress, thumbRatio })
    }
  }, [])

  useEffect(() => {
    update()
    const el = scrollRef.current
    if (!el) return
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [update, summary])

  return (
    <div className="relative w-full" style={{ height: maxHeight }}>
      <div
        ref={scrollRef}
        onScroll={update}
        className="absolute inset-0 overflow-y-auto scrollbar-hide pr-[12px] text-xs font-regular leading-[14px] text-black whitespace-pre-wrap"
        style={{ scrollbarWidth: 'none' }}
      >
        {summary}
      </div>
      {overflows && (
        <div className="absolute right-0 top-0 bottom-0 w-1 pointer-events-none">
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
