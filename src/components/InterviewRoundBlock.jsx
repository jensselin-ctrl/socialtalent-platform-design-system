/**
 * InterviewRoundBlock — "Round" content stage
 *
 * Used inside the Launch-interview popup (Figma node 16399-43789).
 * Back button in the top-left plus a vertical stack of emerald
 * "Round N" CTAs. Each CTA is a full-width pill with the round label
 * aligned left and a small right-arrow glyph.
 *
 * Props
 *   rounds   Round[]  — list of round options. Each item:
 *                         { id, label, onClick? }
 *                       If omitted, defaults to three rounds "Round 1..3".
 *   onBack   function — called when the back button is clicked
 *   onSelect function — `(id) => void` called when a round is clicked
 *   className string
 *
 * Fixed 390px wide — matches the other Launch-interview content blocks.
 */

import { ArrowLeftIcon, ArrowRightIcon } from '../Icons'

const DEFAULT_ROUNDS = [
  { id: 'r1', label: 'Round 1' },
  { id: 'r2', label: 'Round 2' },
  { id: 'r3', label: 'Round 3' },
]

export default function InterviewRoundBlock({
  rounds = DEFAULT_ROUNDS,
  onBack,
  onSelect,
  className = '',
}) {
  return (
    <div
      className={[
        'flex flex-col gap-[24px] items-start w-[390px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Back button — 30x30 white box, ocean border, 12px left arrow */}
      <button
        type="button"
        aria-label="Back"
        onClick={onBack}
        className={[
          'flex items-center justify-center size-[30px]',
          'bg-white border border-ocean rounded-[4px]',
          'hover:bg-frost transition-colors',
        ].join(' ')}
      >
        <ArrowLeftIcon size={12} className="text-black" />
      </button>

      {/* Round CTAs */}
      <div className="flex flex-col gap-[8px] items-start w-full">
        {rounds.map((r) => (
          <button
            key={r.id ?? r.label}
            type="button"
            onClick={() => {
              r.onClick?.()
              onSelect?.(r.id ?? r.label)
            }}
            className={[
              'flex items-center gap-[16px] w-full',
              'bg-emerald rounded-[4px]',
              'px-[20px] py-[12px]',
              'hover:bg-leaf transition-colors',
            ].join(' ')}
          >
            <span className="flex-1 text-left text-xs-strong font-demibold text-white leading-[14px]">
              {r.label}
            </span>
            <ArrowRightIcon size={16} color="#FFFFFF" className="shrink-0" />
          </button>
        ))}
      </div>
    </div>
  )
}
