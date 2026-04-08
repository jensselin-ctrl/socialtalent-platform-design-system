/**
 * ProgressBar — Horizontal progress bar
 *
 * Props:
 *   progress  number  — 0–100 completion %    default: 0
 *   className string  — use to control width  default: 'w-full'
 */

export default function ProgressBar({ progress = 0, className = 'w-full' }) {
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <div className={`relative h-[10px] rounded-[5px] bg-pastel overflow-hidden ${className}`}>
      {clamped > 0 && (
        <div
          className="absolute inset-y-0 left-0 rounded-[5px] bg-emerald transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      )}
    </div>
  )
}
