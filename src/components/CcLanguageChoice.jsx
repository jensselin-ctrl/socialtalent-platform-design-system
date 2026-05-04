/**
 * CcLanguageChoice — Player action-bar caption + language picker
 * (Figma 1540-10477)
 *
 * Four frames captured by `value` (selected language / null) × `open`:
 *
 *   default                24×24 `CcOnIcon`  (something selected)
 *   captions off           24×24 `CcOffIcon` (`value = null`)
 *   Open                   `CcOnIcon` trigger + 280px-wide language popup
 *                          floating directly above (`bottom-full mb-[7px]
 *                          right-0`). "Captions off" runs as the first row;
 *                          the row whose code matches `value` flips to white
 *                          (selected). All other rows render bg-black /
 *                          white text.
 *   captions off open      Same popup but "Captions off" itself is the
 *                          selected white row (because `value = null`); the
 *                          bottom trigger swaps to `CcOffIcon`.
 *
 * Popup geometry (per Figma):
 *   • Outer container fixed `h-[321px]`, `rounded-[5px]`, `overflow-y-auto`
 *     (4px overlay `Scrollbar` at `right-[4px] top-[4px] bottom-[4px]` per
 *     CLAUDE.md scrollbar geometry, only rendered when overflowing).
 *   • Inner stack `bg-pastel #C2F4C4` so the 1px `gap-px` line between
 *     "Captions off" and the first language row reads as a subtle pastel
 *     divider. Languages below run flush (no gap) — they're all bg-black so
 *     no visible separator is needed.
 *   • Each row uses the canonical PlayerChoice-big frame (`px-[9px]
 *     py-[13px]`, 12px Medium, `items-start`, **no border-radius**).
 *   • 7px gap between the popup body and the trigger icon.
 *
 * Default languages list mirrors Figma exactly (auto-translated suffix and
 * the "Português do Brasil (Pt-Br)Auto translated" no-space quirk).
 *
 * Props:
 *   value      string | null   selected language `code` (or null = captions off)
 *                              default null
 *   open       boolean         default false
 *   hovered    boolean         default false — force the popup open (showcase)
 *   languages  Array<{ code, label }>
 *                              default DEFAULT_LANGUAGES (matches Figma copy)
 *   onChange   (code | null) => void   row click
 *   onToggle   () => void              icon click
 *   className  string
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { CcOnIcon, CcOffIcon } from '../Icons'
import Scrollbar from './Scrollbar'

const DEFAULT_LANGUAGES = [
  { code: 'en-us', label: 'English (US)' },
  { code: 'de',    label: 'Deutsch (De)' },
  { code: 'pt-br', label: 'Português do Brasil (Pt-Br)' },
  { code: 'de-auto',    label: 'Deutsch (De) Auto translated' },
  { code: 'es-latam',   label: 'Español (LATAM) Auto translated' },
  { code: 'ja-auto',    label: '日本語 (Ja) Auto translated' },
  { code: 'pt-br-auto', label: 'Português do Brasil (Pt-Br)Auto translated' },
  { code: 'zh-cn-auto', label: '中文 (Zh-Cn) Auto translated' },
  { code: 'ru-auto',    label: 'Pусский (Ru) Auto translated' },
  { code: 'ko-auto',    label: '한국어 (Ko) Auto translated' },
  { code: 'zh-hk-auto', label: '中國人（Zh-Hk) Auto translated' },
]

function Row({ selected, label, onClick }) {
  const colors = selected
    ? 'bg-white text-black'
    : 'bg-black text-white'
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`flex items-start w-[280px] overflow-hidden px-[9px] py-[13px] text-[12px] leading-[14px] font-medium text-left whitespace-nowrap shrink-0 ${colors}`}
    >
      {label}
    </Tag>
  )
}

export default function CcLanguageChoice({
  value = null,
  open = false,
  hovered = false,
  languages = DEFAULT_LANGUAGES,
  onChange,
  onToggle,
  className = '',
}) {
  const Icon = value === null ? CcOffIcon : CcOnIcon
  const reveal = open || hovered

  const scrollRef = useRef(null)
  const [overflows, setOverflows] = useState(false)
  const [scrollState, setScrollState] = useState({ thumbRatio: 1, progress: 0 })

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflow = scrollHeight > clientHeight + 1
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

  useEffect(() => {
    if (reveal) updateScroll()
  }, [updateScroll, reveal, languages])

  // Reveal logic:
  //   • `open` (controlled) or `hovered` (forced for showcase) → always shown
  //   • else: opacity 0 + pointer-events-none, flipped on group hover
  const revealClass = reveal
    ? 'opacity-100 pointer-events-auto'
    : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'

  return (
    <div className={`group relative size-[24px] ${className}`}>
      {/* Trigger — CC icon */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={value === null ? 'Captions off' : 'Captions on'}
        aria-expanded={reveal}
        className="size-[24px] flex items-center justify-center text-white"
      >
        <Icon size={24} />
      </button>

      {/* Popup — always rendered so :hover can flip it; pointer-events
          locked off until shown so the surrounding action bar still gets
          clicks. The 7px gap above the trigger is rendered as `pb-[7px]`
          (not `mb-[7px]`) so the popup's hit area bridges the gap — the
          mouse can move from the icon up to the menu without leaving the
          group's :hover scope. */}
      <div
        className={`absolute bottom-full pb-[7px] right-0 w-[280px] flex flex-col items-end z-30 transition-opacity ${revealClass}`}
      >
        {/* Outer fixed-height frame holds the scroll viewport AND the
            overlay scrollbar as siblings — keeps the bar pinned while the
            inner viewport scrolls. */}
        <div className="relative h-[321px] w-full rounded-[5px] overflow-hidden">
          <div
            ref={scrollRef}
            onScroll={updateScroll}
            className="absolute inset-0 overflow-y-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            <div className="flex flex-col items-start bg-pastel min-h-full">
              {/* Header pair — Captions off + first language separated by a
                  1px pastel divider via gap-px. */}
              <div className="flex flex-col gap-px items-start w-full">
                <Row
                  label="Captions off"
                  selected={value === null}
                  onClick={() => onChange?.(null)}
                />
                {languages[0] && (
                  <Row
                    key={languages[0].code}
                    label={languages[0].label}
                    selected={value === languages[0].code}
                    onClick={() => onChange?.(languages[0].code)}
                  />
                )}
              </div>

              {/* Remaining languages — run flush (no gap). */}
              {languages.slice(1).map(lang => (
                <Row
                  key={lang.code}
                  label={lang.label}
                  selected={value === lang.code}
                  onClick={() => onChange?.(lang.code)}
                />
              ))}
            </div>

            {/* Overlay scrollbar — pinned to the OUTER frame so it stays
                fixed while the viewport scrolls. Opacity 60 per Figma. */}
          </div>
          {overflows && (
            <div className="absolute right-[4px] top-[4px] bottom-[4px] flex items-stretch pointer-events-none opacity-60">
              <Scrollbar
                thumbRatio={scrollState.thumbRatio}
                scrollProgress={scrollState.progress}
                className="h-full"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
