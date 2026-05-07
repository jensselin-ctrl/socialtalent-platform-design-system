/**
 * SkillsProgressBarBlock — Single segment of a skills progress bar
 *
 * Figma node 1811-2643, 4 variants (2 colours × 2 end-shapes):
 *   • default        → moss          + square    (middle of stack)
 *   • hover          → pistache      + square    (middle, hovered)
 *   • Rounded        → moss          + 15px right radius (end of stack)
 *   • Roounded hover → pistache      + 15px right radius (end, hovered)
 *
 * Used as horizontal segments stacked into a per-skill progress bar.
 * The rightmost segment passes `rounded` so the stack has a smooth
 * right edge.
 *
 * ⚠ COLOUR NOTE: Figma's "Complemantary/Moss" token is #659A7E in
 * this file, but the project's existing `moss` token in
 * `tailwind.config.js` is #6B9F83 — they diverged at some point. The
 * Figma value is hard-coded here as `bg-[#659A7E]` to keep this
 * component pixel-faithful; the global `moss` token is left
 * untouched because changing it would ripple across every existing
 * moss usage. If the design team confirms the new value is the
 * canonical moss, update the token globally and replace the literal
 * here with `bg-moss`.
 *
 * Props:
 *   hover     boolean   — true → pistache fill   default: false
 *   rounded   boolean   — true → 15px right-end radius (end of stack)
 *                                                       default: false
 *   width     number    — segment width in px      default: 212
 *                          (production usage in `MyProgressInfoBlock`
 *                          passes per-segment widths like 167/225/111
 *                          so the bars can match the underlying point
 *                          totals; standalone showcase uses default
 *                          212 from the Figma component frame)
 *   className string    — additional layout classes
 */

export default function SkillsProgressBarBlock({
  hover = false,
  rounded = false,
  width = 212,
  className = '',
}) {
  return (
    <div
      style={{ width: `${width}px` }}
      className={[
        'h-[30px] cursor-pointer transition-colors',
        // Mouse-driven hover: default moss → pistache. The `hover`
        // prop forces the pistache state for static showcases /
        // controlled overlays (e.g. tooltip previews).
        hover ? 'bg-pistache' : 'bg-[#659A7E] hover:bg-pistache',
        rounded ? 'rounded-br-[15px] rounded-tr-[15px]' : '',
        className,
      ].filter(Boolean).join(' ')}
    />
  )
}
