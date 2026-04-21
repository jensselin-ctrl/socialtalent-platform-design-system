/**
 * AskCara — "Ask Cara" AI assistant pill
 *
 * Figma node 16090-5474. A rounded pill with a 40px avatar photo of
 * Cara on the left and the label "Ask Cara" on the right, on a soft
 * `gradient-8` background (pastel → frost, 163° diagonal). Used in
 * the centre of the top navigation strip when the AI assistant is
 * enabled — clicking it opens the Cara chat panel.
 *
 * The avatar reuses `Avatar variant="photo-chat"` (40px rounded
 * photo) so it stays consistent with the rest of the avatar family.
 *
 * States (Figma node 16090-5476):
 *   • default → `bg-gradient-8` (pastel → frost, 135°)
 *   • hover   → `bg-gradient-6` (frost → lime,   135°)
 *
 * Props
 *   label    string      default: "Ask Cara"
 *   src      string      — avatar photo URL (typically cara.png)
 *   alt      string      — avatar alt text (default: "Cara")
 *   onClick  function
 *   className string
 *
 * Usage
 *   import caraImg from './assets/cara.png'
 *   <AskCara src={caraImg} onClick={() => openChat()} />
 */

import Avatar from './Avatar'

export default function AskCara({
  label = 'Ask Cara',
  src,
  alt = 'Cara',
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={[
        // Gradient-8 is C2F4C4 → EBF5EB. Using the token-backed
        // Tailwind class so the 163° angle stays consistent with
        // the rest of the gradient family in the system.
        'inline-flex items-center gap-[20px] pr-[20px] rounded-[20px]',
        // Default → gradient-8 (pastel → frost). Hover swaps to
        // gradient-6 (frost → lime) — matches the Figma hover
        // variant exactly.
        'bg-gradient-8 hover:bg-gradient-6',
        'transition-[background-image]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <Avatar variant="photo-chat" src={src} alt={alt} />
      <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
        {label}
      </span>
    </button>
  )
}
