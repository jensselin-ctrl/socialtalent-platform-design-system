/**
 * Scrollbar — Vertical custom scrollbar
 *
 * Props:
 *   thumbRatio      number   — thumb height as fraction of track (0–1)   default: 0.66
 *   scrollProgress  number   — scroll position (0 = top, 1 = bottom)     default: 0
 *   className       string
 */

export default function Scrollbar({ thumbRatio = 0.66, scrollProgress = 0, className = '' }) {
  const ratio = Math.min(1, Math.max(0, thumbRatio))
  const progress = Math.min(1, Math.max(0, scrollProgress))
  const thumbTop = progress * (1 - ratio) * 100
  const thumbHeight = ratio * 100

  return (
    <div className={`relative w-1 ${className}`}>
      {/* Track */}
      <div className="absolute inset-0 bg-black-10 rounded-[8px]" />
      {/* Thumb */}
      <div
        className="absolute w-full bg-black-50 rounded-[8px]"
        style={{ top: `${thumbTop}%`, height: `${thumbHeight}%` }}
      />
    </div>
  )
}
