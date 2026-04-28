/**
 * SpiderChartBlock — Hiring-criteria radar chart card
 * (Figma frame 13346-7761, 8 variants: Round 01/02/03 single-candidate
 * views, Compare-completed-candidates 0/1/2/3 multi-candidate overlays,
 * plus the empty round 0).
 *
 * 1061px white card with a black border and `rounded-[10px]` corners.
 * Two-column body: left 478px column listing the A–J hiring criteria
 * (16px filled emerald checklist circle marks the criteria assessed in
 * this round) + right 360×360 SVG radar chart with 5 concentric rings,
 * 10 radial spokes labelled A–J, scale numbers 1–5 along the A axis,
 * and one or more candidate polygons.
 *
 * In **single-candidate mode** (Round 01/02/03) the polygon is filled
 * + stroked emerald and the card body stops at the chart row.
 *
 * In **compare mode** the card adds:
 *   - a header H4 title (`title` prop) above the criteria list
 *   - a legend row of `CandidateNavRow`s under the chart, one per series
 *     (each disc tinted to match its polygon stroke colour)
 *   - an optional summary section (`summaryTitle` + `summary`)
 *
 * Series shape:
 *   { name: string, color: string, scores: number[10], filled?: boolean }
 *
 * `scores` is an array of 10 values 0–5, indexed in axis order
 * (A=0, B=1, … J=9). Missing/zero scores collapse to the centre — used
 * by Round 01 to show only the A criterion.
 *
 * Atomic composition: pure SVG primitive for the radar (no charting
 * library), reuses `ChecklistCircleIcon` for the criteria checks and
 * `CandidateNavRow` for the legend chips. The `CandidateNavRow` gets a
 * coloured disc passed via its `avatar` slot so the legend dot reads as
 * the polygon's series colour.
 */

import { ChecklistCircleIcon } from '../Icons'
import CandidateNavRow from './CandidateNavRow'

const AXES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
const RING_STEP = 36
const RINGS = 5
const MAX_R = RING_STEP * RINGS // 180
const CENTER = 200
const SVG_SIZE = 400

const DEFAULT_CRITERIA = [
  { letter: 'A', label: 'Skills and Motivation' },
  { letter: 'B', label: 'Strategic Thinking for Positioning and Messaging' },
  { letter: 'C', label: 'Content Creation Across Various Channels' },
  { letter: 'D', label: 'Data and Metrics-Driven Decision-Making' },
  { letter: 'E', label: 'Demonstrated Success in Go-to-Market Strategies' },
  { letter: 'F', label: 'Proven Track Record of Driving High Product Adoption' },
  { letter: 'G', label: 'Communication Skills' },
  { letter: 'H', label: 'Teamwork' },
  { letter: 'I', label: 'Fit with the Broader Team' },
  { letter: 'J', label: 'Motivation' },
]

function angleFor(i) {
  // Axis 0 (A) at the top, indices increase clockwise.
  return -Math.PI / 2 + i * ((2 * Math.PI) / AXES.length)
}

function pointFor(score, i, cx = CENTER, cy = CENTER) {
  const a = angleFor(i)
  const r = Math.max(0, Math.min(score, RINGS)) * RING_STEP
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
}

function pathForScores(scores) {
  return (
    scores
      .map((s, i) => {
        const [x, y] = pointFor(s, i)
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
      })
      .join(' ') + ' Z'
  )
}

function CriteriaCheck() {
  return (
    <ChecklistCircleIcon
      size={16}
      className="[&_circle]:fill-emerald [&_path:last-child]:fill-white"
    />
  )
}

export default function SpiderChartBlock({
  title,
  criteriaTitle = 'Hiring criteria',
  criteria = DEFAULT_CRITERIA,
  series = [],
  legend = false,
  selectedSeries,           // string (name) — frost legend chip + filled polygon
  onSeriesSelect,           // (name) => void — when present, legend chips are clickable
  summaryTitle,
  summary,
  width = 1061,
  className = '',
}) {
  const showLegend = legend || series.length > 1
  const isCompare = Boolean(title || summary || showLegend)

  // When a series is selected, force-fill that one and stroke-only the rest.
  // Otherwise honour each series's own `filled` flag (single-candidate rounds
  // pass `filled: true`; bare compare overlays leave it unset / false).
  const renderSeries = series.map((s) => {
    if (selectedSeries) return { ...s, filled: s.name === selectedSeries }
    return s
  })

  return (
    <div
      style={{ width }}
      className={`bg-white border border-black rounded-[10px] px-[40px] py-[32px] flex flex-col gap-[40px] ${className}`}
    >
      <div className="flex flex-col gap-[24px] w-full">
        <div className="flex gap-[80px] items-start w-[981px]">
          {/* Criteria list */}
          <div className="flex flex-col gap-[12px] items-start justify-center">
            {title && (
              <h3 className="text-h4 font-demibold leading-[21.9px] text-black">
                {title}
              </h3>
            )}
            <p className="text-accent font-demibold leading-[20px] text-black">
              {criteriaTitle}
            </p>
            <ul className="flex flex-col gap-[12px] items-start w-[478px]">
              {criteria.map((c) => (
                <li
                  key={c.letter}
                  className="flex gap-[16px] items-center w-full text-sm text-black leading-[18px]"
                >
                  <span className="inline-flex shrink-0 size-[16px]">
                    {c.checked && <CriteriaCheck />}
                  </span>
                  <span className="font-demibold w-[16px] shrink-0">{c.letter}:</span>
                  <span className="font-regular max-w-[422px]">{c.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Radar chart */}
          <RadarChart series={renderSeries} />
        </div>

        {/* Legend */}
        {showLegend && (
          <div className="flex flex-wrap gap-[24px] items-center w-full">
            {series.map((s) => (
              <CandidateNavRow
                key={s.name}
                name={s.name}
                selected={s.name === selectedSeries}
                onClick={onSeriesSelect ? () => onSeriesSelect(s.name) : undefined}
                avatar={
                  <span
                    aria-hidden="true"
                    className="inline-flex shrink-0 size-[16px] rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {isCompare && summary && (
        <div className="flex flex-col gap-[12px] items-start text-black">
          {summaryTitle && (
            <p className="text-accent font-demibold leading-[20px]">{summaryTitle}</p>
          )}
          <div className="text-sm font-regular leading-[18px] w-[600px] whitespace-pre-wrap">
            {summary}
          </div>
        </div>
      )}
    </div>
  )
}

function RadarChart({ series }) {
  return (
    <svg
      width={360}
      height={360}
      viewBox={`-20 -20 ${SVG_SIZE + 40} ${SVG_SIZE + 40}`}
      role="img"
      aria-label="Hiring criteria radar chart"
      className="shrink-0"
    >
      {/* Concentric rings */}
      {Array.from({ length: RINGS }).map((_, i) => (
        <circle
          key={`ring-${i}`}
          cx={CENTER}
          cy={CENTER}
          r={(i + 1) * RING_STEP}
          fill="none"
          stroke="#C1C1C1"
          strokeWidth={1}
        />
      ))}

      {/* Radial spokes */}
      {AXES.map((_, i) => {
        const [x, y] = pointFor(RINGS, i)
        return (
          <line
            key={`spoke-${i}`}
            x1={CENTER}
            y1={CENTER}
            x2={x}
            y2={y}
            stroke="#C1C1C1"
            strokeWidth={1}
          />
        )
      })}

      {/* Scale labels 1–5 along A axis (top), nudged right of the spoke */}
      {Array.from({ length: RINGS }).map((_, i) => (
        <text
          key={`scale-${i}`}
          x={CENTER + 8}
          y={CENTER - (i + 1) * RING_STEP + 4}
          fill="#1D1D1B"
          fontFamily="TT Hoves Pro, sans-serif"
          fontSize={10}
          fontWeight={400}
        >
          {i + 1}
        </text>
      ))}

      {/* Axis letter labels around the perimeter */}
      {AXES.map((letter, i) => {
        const a = angleFor(i)
        const lr = MAX_R + 18
        const x = CENTER + lr * Math.cos(a)
        const y = CENTER + lr * Math.sin(a)
        return (
          <text
            key={`letter-${letter}`}
            x={x}
            y={y}
            fill="#1D1D1B"
            fontFamily="TT Hoves Pro, sans-serif"
            fontSize={10}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {letter}
          </text>
        )
      })}

      {/* Series polygons (drawn last so they sit on top of the grid) */}
      {series.map((s) => {
        const d = pathForScores(s.scores)
        return (
          <path
            key={s.name}
            d={d}
            fill={s.filled ? s.color : 'none'}
            fillOpacity={s.filled ? 0.3 : undefined}
            stroke={s.color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        )
      })}
    </svg>
  )
}
