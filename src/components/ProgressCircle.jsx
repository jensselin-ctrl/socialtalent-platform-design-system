/**
 * ProgressCircle — Circular progress indicator
 *
 * Props:
 *   progress    number   — 0–100 completion percentage   default: 0
 *   size        number   — diameter in px                default: 24
 *   className   string
 *
 * States:
 *   0%    → emerald ring only (start)
 *   >0%   → lime arc over emerald ring (in progress)
 *   100%  → full lime ring (complete)
 */

export default function ProgressCircle({ progress = 0, size = 24, className = '' }) {
  const strokeWidth = 1
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (Math.min(100, Math.max(0, progress)) / 100) * circumference

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-label={`${progress}% complete`}
      className={className}
    >
      {/* White interior fill */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="white"
      />
      {/* Background ring */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        className="stroke-emerald"
        strokeWidth={strokeWidth}
      />
      {/* Progress arc */}
      {progress > 0 && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-lime"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      )}
    </svg>
  )
}
