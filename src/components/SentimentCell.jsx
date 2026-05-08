/**
 * SentimentCell — single sentiment-distribution cell (Figma node
 * 15937-3776 "Sentiment component", 4 variants for a 4-point Likert
 * scale).
 *
 * Each cell is a flat coloured tile with a right-aligned percentage
 * label. Designed to stack inside a sentiment-distribution column or row
 * so each cell represents one sentiment level.
 *
 * Variants (Figma property mapping):
 *   `stronglyAgree`    — emerald  `#147D5C` background, white text
 *   `agree`            — pistache `#CBE8C5` background, black text
 *   `disagree`         — forest   `#124035` background, white text
 *   `stronglyDisagree` — stop     `#D91919` background, white text
 *
 * Width modes (`width` prop):
 *   undefined  — default 122 px (matches Figma's standalone-cell variant)
 *   number     — fixed pixel width (e.g. 359 for proportional stacks)
 *   "fill"     — `flex-[1_0_0] min-w-px` (absorbs the remaining space
 *                inside a `SentimentRow`)
 *
 * Atomic — no new icons, just colour tokens. Pass `value` to override the
 * percentage label (numbers render as "{value}%"; strings render as-is so
 * callers can drop in custom labels like "1.2k" or "n/a").
 *
 * Props:
 *   sentiment    "stronglyAgree" | "agree" | "disagree" | "stronglyDisagree"  default: "stronglyAgree"
 *   value        number | string                                              default: 90
 *   width        number | "fill" | undefined                                  default: undefined (= 122 px)
 *   className    string
 */

const SENTIMENT_STYLES = {
  stronglyAgree:    { bg: 'bg-emerald',  text: 'text-white' },
  agree:            { bg: 'bg-pistache', text: 'text-black' },
  disagree:         { bg: 'bg-forest',   text: 'text-white' },
  stronglyDisagree: { bg: 'bg-stop',     text: 'text-white' },
}

export default function SentimentCell({
  sentiment = 'stronglyAgree',
  value = 90,
  width,
  className = '',
}) {
  const style = SENTIMENT_STYLES[sentiment] ?? SENTIMENT_STYLES.stronglyAgree
  const label = typeof value === 'number' ? `${value}%` : value

  // Width handling: inline style wins over any Tailwind w-[…] class so
  // callers can safely pass a numeric width without precedence games.
  const isFill = width === 'fill'
  const widthClass = isFill ? 'flex-[1_0_0] min-w-px' : width === undefined ? 'w-[122px]' : ''
  const widthStyle =
    typeof width === 'number' ? { width: `${width}px` } : undefined

  return (
    <div
      className={`
        flex items-center justify-end
        px-[2px] py-[16px]
        ${widthClass} ${style.bg} ${style.text} ${className}
      `}
      style={widthStyle}
    >
      <span className="text-xs-strong font-demibold leading-[14px] whitespace-nowrap">
        {label}
      </span>
    </div>
  )
}
