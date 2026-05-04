/**
 * Speed — Player action-bar playback-speed control (Figma 1540-11596)
 *
 * Two frames captured by hover:
 *
 *   Default   20×20 trigger showing the current speed as "x{value}"
 *             (16px Regular white, centred).
 *   Variant2  Same trigger + a 43px-wide vertical menu of 6 pills floating
 *             directly above (`bottom-full mb-[2px]`, `left-[calc(50%+0.5px)]`
 *             so the popup centre aligns with the trigger per Figma).
 *
 * Pill stack (top → bottom, fastest → slowest):
 *   2x | 1.75x | 1.50x | 1.25x | 1x | 0.75x
 *
 * The pill matching `value` flips to `bg-white` + black text (selected); all
 * others are `bg-black` + white text. The first / last pills round the top
 * / bottom corners by 4px; middle pills share flush borders. Each pill uses
 * the canonical 10px Medium / `p-[8px]` PlayerChoice-small frame.
 *
 * Props:
 *   value     0.75 | 1 | 1.25 | 1.5 | 1.75 | 2  default 1
 *   hovered   boolean   default false — force the menu open (showcase use;
 *                       real hover uses CSS `:hover` via the `group` wrapper)
 *   onChange  (next:number) => void — pill click
 *   className string
 */

const OPTIONS = [
  { value: 2,    label: '2x'    },
  { value: 1.75, label: '1.75x' },
  { value: 1.5,  label: '1.50x' }, // trailing zero per Figma
  { value: 1.25, label: '1.25x' },
  { value: 1,    label: '1x'    },
  { value: 0.75, label: '0.75x' },
]

function triggerLabel(value) {
  // Figma trigger uses an "x" prefix ("x1" not "1x") — preserve that order.
  return `x${value}`
}

export default function Speed({
  value = 1,
  hovered = false,
  onChange,
  className = '',
}) {
  const revealClass = hovered
    ? 'opacity-100 pointer-events-auto'
    : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'

  return (
    <div className={`group relative size-[20px] ${className}`}>
      {/* Trigger — current speed, always visible */}
      <span className="absolute inset-0 flex items-center justify-center text-[16px] leading-[20px] font-regular text-white">
        {triggerLabel(value)}
      </span>

      {/* Popup pill stack — sits 2px above the trigger */}
      <div
        className={`absolute bottom-full mb-[2px] left-[calc(50%+0.5px)] -translate-x-1/2 w-[43px] flex flex-col items-stretch transition-opacity ${revealClass}`}
      >
        {OPTIONS.map((opt, i) => {
          const selected = opt.value === value
          const first = i === 0
          const last = i === OPTIONS.length - 1
          const radius =
            first ? 'rounded-t-[4px]' : last ? 'rounded-b-[4px]' : ''
          const colors = selected
            ? 'bg-white text-black'
            : 'bg-black text-white'
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange?.(opt.value)}
              className={`w-full flex items-center justify-center overflow-hidden p-[8px] text-[10px] leading-[14px] font-medium whitespace-nowrap ${colors} ${radius}`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
