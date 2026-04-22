/**
 * InterviewMetricsBlock — Horizontal row of three PerformanceCards
 * (Figma "InterviewMetricsBloksIndividualUser", node 15744-3032)
 *
 * Three sizes covering the Figma matrix:
 *   "small"  — 564px total, 3 × 180px percent cards (gap 12px)
 *   "long"   — 768px total, 3 × 240px percent cards (gap 24px)
 *   "roles"  — 564px total, 3 × 180px count cards   (gap 12px)
 *
 * The hover states ("Hover 1/2/3") in the Figma variant list are just the
 * built-in InfoIcon tooltip on each card — handled natively by
 * PerformanceCard, so no extra code is needed here.
 *
 * Atomic composition: renders exactly three `PerformanceCard` instances;
 * no duplicated card layout, no custom tooltip logic.
 *
 * Props:
 *   size    "small" | "long" | "roles"    default: "small"
 *   items   Card[]   — exactly 3 entries. Shape depends on size:
 *                       percent cards  → { progress, label, tooltip? }
 *                       count cards    → { count, label, tooltip? }
 *   className  string
 */

import PerformanceCard from './PerformanceCard'

const SIZE_CONFIG = {
  small: { gap: 12, variant: 'percent', cardSize: 'small',   rowWidth: 564 },
  long:  { gap: 24, variant: 'percent', cardSize: 'default', rowWidth: 768 },
  roles: { gap: 12, variant: 'count',   cardSize: 'default', rowWidth: 564 },
}

export default function InterviewMetricsBlock({
  size = 'small',
  items = [],
  className = '',
}) {
  const config = SIZE_CONFIG[size] ?? SIZE_CONFIG.small
  const { gap, variant, cardSize, rowWidth } = config

  return (
    <div
      className={`flex items-stretch ${className}`}
      style={{ gap: `${gap}px`, width: `${rowWidth}px` }}
      role="group"
      aria-label="Interview metrics"
    >
      {items.map((item, i) => (
        <PerformanceCard
          key={i}
          variant={variant}
          size={cardSize}
          progress={item.progress}
          count={item.count}
          label={item.label}
          tooltip={item.tooltip}
          tone={item.tone}
        />
      ))}
    </div>
  )
}
