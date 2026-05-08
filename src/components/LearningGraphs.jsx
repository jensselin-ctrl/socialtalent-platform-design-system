/**
 * LearningGraphs — 1216 px Insights chart used on the Learning surface
 * (Figma node 15932-42176 "Learning graphs").
 *
 * One component, seven `type` variants. The chart shell (y-axis labels +
 * dashed horizontal gridlines + vertical dashed cell dividers + solid
 * bottom rule + x-axis labels) is shared across every variant; only the
 * bar rendering, y-axis scale, default seed data and the optional legend
 * below the chart differ.
 *
 * Coordinate system (matches Figma exactly across all variants):
 *   • Chart container width 1216 px; chart height varies per type
 *     (249 / 221 / 235 / 253) but the *plot* always lives in the same
 *     y-band: 100 % gridline at y=13, 0 % gridline at y=200, plot height
 *     between gridlines = 187 px.
 *   • Y-axis label column is 32 px wide + 8 px gap. The labels sit
 *     inside a 201 px container (top=6, bottom=chartHeight-207) and are
 *     distributed `justify-between` so the first label centre lands on
 *     the 100 % line and the last on the 0 % line.
 *   • The plot row starts 40 px from the chart's left edge (= 32 px label
 *     column + 8 px gap) and runs to the right edge.
 *   • X-axis label row sits at y=208 (= 0 % line + 8 px gap), independent
 *     of chart height.
 *
 * Variants:
 *   `assigned`         — 3 grouped bars per category (moss / lime /
 *                        forest), 0–100 %, 8 LPs. 3-up legend below.
 *   `nonAssigned`      — 2 grouped bars (lime / forest), 0–100 %, 8 LPs.
 *                        2-up legend below.
 *   `skills`           — 1 single bar with the moss → lime gradient
 *                        (Gradient 5), 0–10000, 6 skills.
 *   `recruiting`       — 1 emerald → ocean gradient bar (Gradient 1),
 *                        0–4000, 7 categories.
 *   `hiring`           — same gradient as recruiting, 7 hiring stages.
 *   `lpMostCompleted`  — 1 pastel → moss gradient bar (Gradient 4),
 *                        0–200, 8 LPs.
 *   `weeklyEngagement` — line + area chart (leaf line, leaf → transparent
 *                        area fill), 0–30, 12 weekly date labels.
 *
 * Hover behaviour — every data point renders the canonical `Tooltip`
 * (ocean bg, white text, downward caret) above the bar / point. Tooltip
 * content is configurable per data point via `data[i].tooltip`; defaults
 * mirror the Figma sample copy.
 *
 * Atomic composition — reuses the existing `Tooltip`. Bars are
 * absolutely-positioned divs with `rounded-tl-[6px] rounded-tr-[6px]`
 * (matches Figma's `Bar` symbol). The line variant uses an inline SVG
 * (polyline + closed area path with a vertical leaf → transparent
 * gradient fill) — no new icon assets ship with this component.
 */

import { useMemo } from 'react'
import Tooltip from './Tooltip'

// ── Default seed data per type (drawn from the Figma sample) ──────────────────

const ASSIGNED_DEFAULT_CATEGORIES = [
  'Licensed Inclusive Leader',
  'Neurodiversity Awareness Learning Path for Managers',
  'Licensed Psychological Safety Leader',
  'Licensed Inclusion Ally',
  'How to Use Generative AI for Sourcing and Recruiting',
  'How to Maintain Your Emotional Wellbeing as a Manager',
  'How to use Generative AI in the Workplace',
  'Licensed for Recruiting Wellness',
]

const ASSIGNED_DEFAULT_DATA = [
  { notStarted: 22, inProgress: 56, completed: 20, tooltip: 'Assigned users: 289\nNot started yet: 24%\nIn progress: 56%\nCompleted: 20%' },
  { notStarted: 2, inProgress: 6, completed: 84, tooltip: 'Assigned users: 320\nNot started yet: 2%\nIn progress: 6%\nCompleted: 84%' },
  { notStarted: 1, inProgress: 2, completed: 91, tooltip: 'Assigned users: 412\nNot started yet: 1%\nIn progress: 2%\nCompleted: 91%' },
  { notStarted: 87, inProgress: 7, completed: 0, tooltip: 'Assigned users: 188\nNot started yet: 87%\nIn progress: 7%\nCompleted: 0%' },
  { notStarted: 34, inProgress: 31, completed: 32, tooltip: 'Assigned users: 256\nNot started yet: 34%\nIn progress: 31%\nCompleted: 32%' },
  { notStarted: 49, inProgress: 26, completed: 19, tooltip: 'Assigned users: 145\nNot started yet: 49%\nIn progress: 26%\nCompleted: 19%' },
  { notStarted: 70, inProgress: 15, completed: 10, tooltip: 'Assigned users: 198\nNot started yet: 70%\nIn progress: 15%\nCompleted: 10%' },
  { notStarted: 4, inProgress: 47, completed: 42, tooltip: 'Assigned users: 274\nNot started yet: 4%\nIn progress: 47%\nCompleted: 42%' },
]

const NON_ASSIGNED_DEFAULT_CATEGORIES = [
  'How to Use Generative AI for Sourcing and Recruiting',
  'Licensed to Grow',
  'How to prepare and plan for a promotion',
  'Licensed Networking Champion',
  'How to Unlock the Power of Generative AI',
  'How to Use Generative AI for Interviewing, Closing & Onboarding',
  'How to make a powerful presentation',
  'How to use Generative AI as a Recruiter',
]

const NON_ASSIGNED_DEFAULT_DATA = [
  { inProgress: 71, completed: 24, tooltip: 'Total users: 412\nIn progress: 71%\nCompleted: 24%' },
  { inProgress: 11, completed: 84, tooltip: 'Total users: 188\nIn progress: 11%\nCompleted: 84%' },
  { inProgress: 3, completed: 91, tooltip: 'Total users: 274\nIn progress: 3%\nCompleted: 91%' },
  { inProgress: 85, completed: 7, tooltip: 'Total users: 198\nIn progress: 85%\nCompleted: 7%' },
  { inProgress: 44, completed: 50, tooltip: 'Total users: 320\nIn progress: 44%\nCompleted: 50%' },
  { inProgress: 60, completed: 35, tooltip: 'Total users: 256\nIn progress: 60%\nCompleted: 35%' },
  { inProgress: 56, completed: 40, tooltip: 'Total users: 145\nIn progress: 56%\nCompleted: 40%' },
  { inProgress: 29, completed: 67, tooltip: 'Total users: 274\nIn progress: 29%\nCompleted: 67%' },
]

const SKILLS_DEFAULT_CATEGORIES = [
  'Recruiting',
  'Talent advisory',
  'Hiring process',
  'Interviewing',
  'Inclusive hiring',
  'Leadership',
]

const SKILLS_DEFAULT_DATA = [
  { value: 6200, tooltip: 'Recruiting\nMinutes watched: 6,200' },
  { value: 4400, tooltip: 'Talent advisory\nMinutes watched: 4,400' },
  { value: 4000, tooltip: 'Hiring process\nMinutes watched: 4,000' },
  { value: 3300, tooltip: 'Interviewing\nMinutes watched: 3,300' },
  { value: 7600, tooltip: 'Inclusive hiring\nMinutes watched: 7,600' },
  { value: 3300, tooltip: 'Leadership\nMinutes watched: 3,300' },
]

const RECRUITING_DEFAULT_CATEGORIES = [
  'Aligning with the Hiring Manager',
  'Sourcing Candidates',
  'Engaging Passive Candidates',
  'Screening Candidates',
  'Coordinating the Interviewing Process',
  'Facilitating Hiring Decisions',
  'Closing Candidates and Coordinating Offers',
]

const RECRUITING_DEFAULT_DATA = [
  { value: 1000, tooltip: 'Aligning with the Hiring Manager\nMinutes watched: 1,000' },
  { value: 1400, tooltip: 'Sourcing Candidates\nMinutes watched: 1,400' },
  { value: 700, tooltip: 'Engaging Passive Candidates\nMinutes watched: 700' },
  { value: 2300, tooltip: 'Screening Candidates\nMinutes watched: 2,300' },
  { value: 2100, tooltip: 'Coordinating the Interviewing Process\nMinutes watched: 2,100' },
  { value: 2700, tooltip: 'Facilitating Hiring Decisions\nMinutes watched: 2,700' },
  { value: 2000, tooltip: 'Closing Candidates and Coordinating Offers\nMinutes watched: 2,000' },
]

const HIRING_DEFAULT_CATEGORIES = [
  'Identify your hiring needs',
  'Opening a job requisition',
  'Preparing for an interview',
  'Interviewing a candidate',
  'Final interview/closing a candidate',
  'How to make hiring decisions after an interview',
  'Giving feedback to candidates',
]

const HIRING_DEFAULT_DATA = [
  { value: 2960, tooltip: 'Identify your hiring needs\nMinutes watched: 2,960' },
  { value: 2580, tooltip: 'Opening a job requisition\nMinutes watched: 2,580' },
  { value: 3120, tooltip: 'Preparing for an interview\nMinutes watched: 3,120' },
  { value: 3640, tooltip: 'Interviewing a candidate\nMinutes watched: 3,640' },
  { value: 3120, tooltip: 'Final interview/closing a candidate\nMinutes watched: 3,120' },
  { value: 600, tooltip: 'How to make hiring decisions\nMinutes watched: 600' },
  { value: 1100, tooltip: 'Giving feedback to candidates\nMinutes watched: 1,100' },
]

const LP_MOST_COMPLETED_DEFAULT_CATEGORIES = [
  'Neurodiversity Awareness Learning Path for Managers',
  'Licensed Psychological Safety Leader',
  'How to prepare and plan for a promotion',
  'How to Unlock the Power of Generative AI',
  'Licensed Inclusive Leader',
  'How to Maintain Your Emotional Wellbeing as a Manager',
  'How to Use Generative AI for Sourcing and Recruiting',
  'Licensed to Grow',
]

// Bar heights below match Figma's drawn `inset-[topY% _ _ 20.95% _]`
// ratios: bar1≈188, bar2≈126, bar3≈121 etc.
const LP_MOST_COMPLETED_DEFAULT_DATA = [
  { value: 188, tooltip: 'Neurodiversity Awareness LP\nCompletions: 188' },
  { value: 126, tooltip: 'Licensed Psychological Safety Leader\nCompletions: 126' },
  { value: 121, tooltip: 'How to prepare and plan for a promotion\nCompletions: 121' },
  { value: 119, tooltip: 'How to Unlock the Power of Generative AI\nCompletions: 119' },
  { value: 117, tooltip: 'Licensed Inclusive Leader\nCompletions: 117' },
  { value: 112, tooltip: 'How to Maintain Your Emotional Wellbeing\nCompletions: 112' },
  { value: 106, tooltip: 'How to Use Generative AI for Sourcing and Recruiting\nCompletions: 106' },
  { value: 102, tooltip: 'Licensed to Grow\nCompletions: 102' },
]

const WEEKLY_DEFAULT_CATEGORIES = [
  '26th Jan', '2nd Feb', '9th Feb', '23rd Feb', '2nd Mar', '9th Mar',
  '9th Mar', '16th Mar', '23rd Mar', '30th Mar', '6th Apr', '13th Apr',
]

const WEEKLY_DEFAULT_DATA = [
  { value: 18, tooltip: '26th Jan\nActive learners: 18' },
  { value: 21, tooltip: '2nd Feb\nActive learners: 21' },
  { value: 20, tooltip: '9th Feb\nActive learners: 20' },
  { value: 30, tooltip: '23rd Feb\nActive learners: 30' },
  { value: 24, tooltip: '2nd Mar\nActive learners: 24' },
  { value: 21, tooltip: '9th Mar\nActive learners: 21' },
  { value: 25, tooltip: '9th Mar\nActive learners: 25' },
  { value: 22, tooltip: '16th Mar\nActive learners: 22' },
  { value: 27, tooltip: '23rd Mar\nActive learners: 27' },
  { value: 22, tooltip: '30th Mar\nActive learners: 22' },
  { value: 25, tooltip: '6th Apr\nActive learners: 25' },
  { value: 29, tooltip: '13th Apr\nActive learners: 29' },
]

const TYPE_CONFIG = {
  assigned: {
    chartHeight: 249,
    yMax: 100,
    yLabels: ['100%', '75%', '50%', '25%', '0%'],
    barWidth: 40,
    cellWidth: 140,
    bars: ['notStarted', 'inProgress', 'completed'],
    barColors: { notStarted: '#6B9F83', inProgress: '#97F881', completed: '#124035' },
    legend: [
      { key: 'notStarted', label: 'Not started yet', color: '#6B9F83' },
      { key: 'inProgress', label: 'In progress', color: '#97F881' },
      { key: 'completed', label: 'Completed', color: '#124035' },
    ],
    defaultCategories: ASSIGNED_DEFAULT_CATEGORIES,
    defaultData: ASSIGNED_DEFAULT_DATA,
  },
  nonAssigned: {
    chartHeight: 249,
    yMax: 100,
    yLabels: ['100%', '75%', '50%', '25%', '0%'],
    barWidth: 40,
    cellWidth: 140,
    bars: ['inProgress', 'completed'],
    barColors: { inProgress: '#97F881', completed: '#124035' },
    legend: [
      { key: 'inProgress', label: 'In progress', color: '#97F881' },
      { key: 'completed', label: 'Completed', color: '#124035' },
    ],
    defaultCategories: NON_ASSIGNED_DEFAULT_CATEGORIES,
    defaultData: NON_ASSIGNED_DEFAULT_DATA,
  },
  skills: {
    chartHeight: 221,
    yMax: 10000,
    yLabels: [10000, 7500, 5000, 2500, 0],
    barWidth: 56,
    cellWidth: 140,
    bars: ['value'],
    barGradient: 'linear-gradient(112.08deg, #6B9F83 0%, #97F881 100%)',
    defaultCategories: SKILLS_DEFAULT_CATEGORIES,
    defaultData: SKILLS_DEFAULT_DATA,
    singleLineLabels: true,
  },
  recruiting: {
    chartHeight: 235,
    yMax: 4000,
    yLabels: [4000, 3000, 2000, 1000, 0],
    barWidth: 56,
    cellWidth: 140,
    bars: ['value'],
    barGradient: 'linear-gradient(112.08deg, #147D5C 0%, #02271F 100%)',
    defaultCategories: RECRUITING_DEFAULT_CATEGORIES,
    defaultData: RECRUITING_DEFAULT_DATA,
  },
  hiring: {
    chartHeight: 235,
    yMax: 4000,
    yLabels: [4000, 3000, 2000, 1000, 0],
    barWidth: 56,
    cellWidth: 140,
    bars: ['value'],
    barGradient: 'linear-gradient(112.08deg, #147D5C 0%, #02271F 100%)',
    defaultCategories: HIRING_DEFAULT_CATEGORIES,
    defaultData: HIRING_DEFAULT_DATA,
  },
  lpMostCompleted: {
    chartHeight: 253,
    yMax: 200,
    yLabels: [200, 150, 100, 50, 0],
    barWidth: 56,
    cellWidth: 140,
    bars: ['value'],
    barGradient: 'linear-gradient(112.08deg, #C2F4C4 0%, #6B9F83 100%)',
    defaultCategories: LP_MOST_COMPLETED_DEFAULT_CATEGORIES,
    defaultData: LP_MOST_COMPLETED_DEFAULT_DATA,
  },
  weeklyEngagement: {
    chartHeight: 221,
    chartKind: 'line',
    yMax: 30,
    yLabels: [30, 20, 15, 10, 0],
    cellWidth: 40,
    defaultCategories: WEEKLY_DEFAULT_CATEGORIES,
    defaultData: WEEKLY_DEFAULT_DATA,
    singleLineLabels: true,
  },
}

// Plot strip = the vertical band between the 100 % gridline (y=13) and the
// 0 % gridline (y=200). Constant for every variant — chartHeight just
// changes how much room the labels get below the plot.
const PLOT_TOP = 13
const PLOT_BOTTOM_Y = 200
const PLOT_HEIGHT = PLOT_BOTTOM_Y - PLOT_TOP // 187

// Y-axis label container ends 7 px below the 0 % gridline (= half a 14 px
// label) so the bottom label centre lands exactly on the 0 % line.
const Y_AXIS_BOTTOM_INSET_FROM_PLOT = 7
// Plot row left offset (matches Figma's `left-[3.29%]` of 1216 px).
const PLOT_LEFT = 40
// Gap between 0 % gridline and the x-axis label row.
const X_LABEL_GAP = 8
const X_LABEL_TOP = PLOT_BOTTOM_Y + X_LABEL_GAP // 208

// ── Bar group ─────────────────────────────────────────────────────────────────

function BarGroup({ config, datum }) {
  const { bars, barWidth, barColors, barGradient } = config
  const totalWidth = bars.length * barWidth

  // Auto-height (no explicit `height`) so the BarGroup container hugs
  // the tallest bar in the group. Combined with `absolute bottom-0` and
  // `items-end`, bars sit on the 0 % gridline and the container's TOP
  // = tallest bar's TOP. The tooltip's `bottom-[calc(100%-6px)]` then
  // resolves to the canonical "caret 6 px below the tallest bar's top
  // edge" position used by `BarGraph` / `Histogram` (Figma node
  // 15932-42007 — the tooltip floats just above the tallest bar in the
  // group with the caret tip overlapping the bar's top edge).
  return (
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-end group cursor-default"
      style={{ width: totalWidth }}
    >
      {bars.map((key) => {
        const value = Number(datum?.[key]) || 0
        const heightPx = (Math.max(0, Math.min(config.yMax, value)) / config.yMax) * PLOT_HEIGHT
        const fill = barColors?.[key]
        return (
          <div
            key={key}
            className="rounded-tl-[6px] rounded-tr-[6px]"
            style={{
              width: barWidth,
              height: heightPx,
              backgroundColor: fill,
              backgroundImage: !fill ? barGradient : undefined,
            }}
          />
        )
      })}
      {datum?.tooltip && (
        <div
          className="
            absolute left-1/2 -translate-x-1/2
            bottom-[calc(100%-6px)]
            opacity-0 group-hover:opacity-100 transition-opacity
            pointer-events-none
          "
        >
          <Tooltip text={datum.tooltip} size="Big" align="Center" />
        </div>
      )}
    </div>
  )
}

// ── Line / area chart — for `weeklyEngagement` only ──────────────────────────

function LineOverlay({ config, data, plotRowWidth }) {
  const { yMax, cellWidth } = config
  const n = data.length
  const totalCellWidth = n * cellWidth
  const gap = n > 1 ? (plotRowWidth - totalCellWidth) / (n - 1) : 0

  const points = data.map((d, i) => {
    const v = typeof d === 'number' ? d : Number(d?.value) || 0
    const cellLeft = i * (cellWidth + gap)
    const x = cellLeft + cellWidth / 2
    const y = PLOT_HEIGHT - (Math.max(0, Math.min(yMax, v)) / yMax) * PLOT_HEIGHT
    return {
      x,
      y,
      tooltip: typeof d === 'number' ? null : d.tooltip,
      cellLeft,
    }
  })

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ')
  const areaPath =
    `M${points[0].x},${PLOT_HEIGHT} ` +
    points.map((p) => `L${p.x},${p.y}`).join(' ') +
    ` L${points[points.length - 1].x},${PLOT_HEIGHT} Z`

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: PLOT_LEFT,
        top: PLOT_TOP,
        width: plotRowWidth,
        height: PLOT_HEIGHT,
      }}
    >
      <svg
        viewBox={`0 0 ${plotRowWidth} ${PLOT_HEIGHT}`}
        width={plotRowWidth}
        height={PLOT_HEIGHT}
        preserveAspectRatio="none"
        className="block"
      >
        <defs>
          <linearGradient id="learning-graphs-area-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00A75D" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#97F881" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#learning-graphs-area-fill)" />
        <polyline
          points={polyline}
          fill="none"
          stroke="#00A75D"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3.5} fill="#00A75D" />
        ))}
      </svg>
      {/* Hover targets — invisible cells centred on each datapoint so the
          canonical Tooltip can fade in above. Tooltip uses absolute
          positioning inside its own cell (group/group-hover). */}
      <div className="absolute inset-0">
        {points.map((p, i) => (
          <div
            key={i}
            className="absolute h-full pointer-events-auto group cursor-default"
            style={{ left: p.cellLeft, width: cellWidth }}
          >
            {p.tooltip && (
              <div
                className="
                  absolute left-1/2 -translate-x-1/2
                  opacity-0 group-hover:opacity-100 transition-opacity
                  pointer-events-none
                "
                style={{ top: p.y, transform: 'translate(-50%, calc(-100% + 6px))' }}
              >
                <Tooltip text={p.tooltip} size="Big" align="Center" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Public component ──────────────────────────────────────────────────────────

export default function LearningGraphs({
  type = 'assigned',
  categories,
  data,
  yMax,
  yLabels,
  className = '',
}) {
  const config = useMemo(() => {
    const base = TYPE_CONFIG[type] ?? TYPE_CONFIG.assigned
    return {
      ...base,
      yMax: yMax ?? base.yMax,
      yLabels: yLabels ?? base.yLabels,
    }
  }, [type, yMax, yLabels])

  const resolvedCategories = categories ?? config.defaultCategories
  const resolvedData = data ?? config.defaultData
  const isLine = config.chartKind === 'line'
  const plotRowWidth = 1216 - PLOT_LEFT // 1176

  return (
    <div className={`flex flex-col gap-[24px] items-center w-[1216px] ${className}`}>
      <div className="relative w-[1216px]" style={{ height: config.chartHeight }}>
        {/* Y-axis labels + horizontal gridlines. Container 201 px tall;
            5 labels distributed `justify-between` so first label centre =
            100 % line (y=13) and last centre = 0 % line (y=200). */}
        <div
          className="absolute left-0 right-0 flex flex-col justify-between pointer-events-none"
          style={{
            top: 6,
            bottom: config.chartHeight - (PLOT_BOTTOM_Y + Y_AXIS_BOTTOM_INSET_FROM_PLOT),
          }}
        >
          {config.yLabels.map((label, i) => {
            const isBottom = i === config.yLabels.length - 1
            return (
              <div key={i} className="flex gap-[8px] items-center">
                <span className="w-[32px] text-[10px] font-medium text-ocean leading-[14px] text-right">
                  {label}
                </span>
                {/* Skip the dashed gridline at the 0 baseline — the
                    solid ocean L-axis below carries that line instead. */}
                {!isBottom && (
                  <div className="flex-1 border-t border-dashed border-moss" />
                )}
              </div>
            )
          })}
        </div>

        {/* Plot row — vertical dashed gridlines + bar groups. Sits between
            the 100 % line (y=13) and the 0 % line (y=200), so its inner
            height is exactly PLOT_HEIGHT (187). */}
        {!isLine && (
          <div
            className="absolute flex justify-between"
            style={{
              left: PLOT_LEFT,
              right: 0,
              top: PLOT_TOP,
              height: PLOT_HEIGHT,
            }}
          >
            {resolvedCategories.map((_label, i) => (
              <div
                key={i}
                className="relative h-full hover:z-20"
                style={{ width: config.cellWidth }}
              >
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-moss" />
                <BarGroup config={config} datum={resolvedData[i]} />
              </div>
            ))}
          </div>
        )}

        {/* Vertical dashed gridlines for the line variant — empty cells so
            the dashed lines render through each x-axis tick. */}
        {isLine && (
          <div
            className="absolute flex justify-between pointer-events-none"
            style={{
              left: PLOT_LEFT,
              right: 0,
              top: PLOT_TOP,
              height: PLOT_HEIGHT,
            }}
          >
            {resolvedCategories.map((_label, i) => (
              <div
                key={i}
                className="relative h-full"
                style={{ width: config.cellWidth }}
              >
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-moss" />
              </div>
            ))}
          </div>
        )}

        {/* Line + area overlay (line variant only) */}
        {isLine && (
          <LineOverlay
            config={config}
            data={resolvedData}
            plotRowWidth={plotRowWidth}
          />
        )}

        {/* L-shaped solid axes — left vertical + bottom horizontal in
            ocean. Drawn AFTER the bars / line so the solid lines paint
            over the data (matches Figma's `Vector2` overlay). */}
        <div
          className="absolute border-l border-b border-ocean pointer-events-none"
          style={{
            left: PLOT_LEFT,
            right: 0,
            top: PLOT_TOP,
            height: PLOT_HEIGHT,
          }}
        />

        {/* X-axis labels — sit 8 px below the 0 % gridline at y=208,
            distributed `justify-between` so each label centres on its
            corresponding bar / data point. */}
        <div
          className="absolute flex justify-between"
          style={{ left: PLOT_LEFT, right: 0, top: X_LABEL_TOP }}
        >
          {resolvedCategories.map((label, i) => (
            <p
              key={i}
              className={`text-[10px] font-demibold text-ocean leading-[14px] text-center ${
                config.singleLineLabels ? 'whitespace-nowrap' : 'whitespace-pre-wrap'
              }`}
              style={{ width: config.cellWidth }}
            >
              {label}
            </p>
          ))}
        </div>
      </div>

      {config.legend && (
        <div className="flex gap-[16px] items-center">
          {config.legend.map((item) => (
            <div key={item.key} className="flex gap-[8px] items-center">
              <span
                className="size-[16px] rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[12px] font-regular text-forest leading-[14px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
