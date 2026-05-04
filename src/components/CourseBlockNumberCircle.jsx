/**
 * CourseBlockNumberCircle — 24px course-step number disc
 *
 * Figma node 867-4754 (player page "Course block" header).
 *
 * A pastel ring around a black step number, with an emerald arc that fills
 * clockwise as `progress` advances.
 *
 *   progress = 0          → start state (pastel ring only)
 *   progress = 1..99      → in-progress (emerald arc over pastel ring)
 *
 * For the completed state, render `<CheckedFilledIcon size={24} />` directly.
 *
 * Props:
 *   progress  number   — 0–100, default 0
 *   number    number   — step number shown in the centre, default 1
 *   className string
 */

export default function CourseBlockNumberCircle({
  progress = 0,
  number = 1,
  className = '',
}) {
  const size = 24
  const strokeWidth = 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(100, Math.max(0, progress))
  const dashOffset = circumference - (clamped / 100) * circumference

  return (
    <div className={`relative size-[24px] shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-label={`${clamped}% complete`}
        className="absolute inset-0"
      >
        <circle cx={size / 2} cy={size / 2} r={radius} fill="white" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-pastel"
          strokeWidth={strokeWidth}
        />
        {clamped > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-emerald"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm-strong font-demibold text-black leading-none">
        {number}
      </span>
    </div>
  )
}
