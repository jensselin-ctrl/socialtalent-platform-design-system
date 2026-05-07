/**
 * MyProgressInfoBlock — Skill Points panel (My-progress page)
 *
 * Figma node 1822-2206 ("My progress info block", 2 variants:
 * Default / hover-with-tooltip). 845×761 white rounded-20 card that
 * combines a left-column list of skill summaries + a horizontal
 * stacked bar chart on the right.
 *
 * Composition (atomic — fully reuses existing primitives):
 *   • Header — H4 "Skill Points" + 20px `InfoIcon`
 *   • Left column — 5 `SkillsPointBlock` instances stacked with
 *     48px gap (Career Mobility / DEI / Hiring / Leadership /
 *     Onboarding)
 *   • Bar chart area — 5 horizontal rows, each row is a flex line
 *     of 2-3 `SkillsProgressBarBlock` segments separated by 2px
 *     `bg-white` divs (the white gaps in Figma are explicit DOM
 *     nodes, not CSS gap, so callers can match the design 1:1).
 *     The last segment in every row gets `rounded` for the
 *     15px right-end radius.
 *   • Gridlines + axis — 6 vertical 1px `bg-black-25` lines that
 *     extend the full chart height with a 10px DemiBold label
 *     below each (0 / 660 / 1320 / 1980 / 2640 / 3300).
 *
 * Layout uses absolute positioning to match Figma to the px:
 *   - Header at (41, 33)
 *   - SkillsPointBlock column at (41, 93), gap-48
 *   - Bar rows at (195, 117), gap-95 (5 × 30 + 4 × 95 = 530)
 *   - Gridlines at top:81, height:611, with axis labels 8px
 *     below the line (12px DemiBold)
 *
 * Props:
 *   title        string             default: 'Skill Points'
 *   skills       Skill[]            — see `DEFAULT_SKILLS` for shape
 *   axisStops    AxisStop[]         — `{ value, x }[]` for the vertical
 *                                       gridlines + bottom labels
 *   onImprove    function           — `(skillTitle) => void`
 *   className    string
 */

import { Fragment } from 'react'
import { InfoIcon } from '../Icons'
import SkillsPointBlock from './SkillsPointBlock'
import SkillsProgressBarBlock from './SkillsProgressBarBlock'
import Tooltip from './Tooltip'

// Segment shape: a plain number (just a width) OR
// `{ width, tooltip }` where `tooltip` is the multi-line string
// shown above the segment on hover. `\n` separates lines (Tooltip
// uses `whitespace-pre-line`).
const TOOLTIP_FOOTER = 'Click to view all content related\nto this skill'
const ttip = (label, points) =>
  `${label}\n${points} points\n\n${TOOLTIP_FOOTER}`

const DEFAULT_SKILLS = [
  {
    title: 'Career Mobility',
    points: 2995,
    segments: [
      { width: 167, tooltip: ttip('Career Planning',  '990/2995') },
      { width: 225, tooltip: ttip('Mentorship',      '1340/2995') },
      { width: 111, tooltip: ttip('Promotion',        '665/2995') },
    ],
  },
  {
    title: 'DEI',
    points: 1440,
    segments: [
      // Figma's hover variant shows this exact tooltip on DEI's first segment
      { width: 167, tooltip: ttip('Inclusive Leadership', '1280/2995') },
      { width: 131, tooltip: ttip('Cultural Awareness',     '120/2995') },
      { width: 50,  tooltip: ttip('Bias Mitigation',         '40/2995') },
    ],
  },
  {
    title: 'Hiring',
    points: 1345,
    segments: [
      { width: 31,  tooltip: ttip('Sourcing',                '230/2995') },
      { width: 189, tooltip: ttip('Interviewing',           '1075/2995') },
      { width: 50,  tooltip: ttip('Offer & Negotiation',      '40/2995') },
    ],
  },
  {
    title: 'Leadership',
    points: 770,
    segments: [
      { width: 131, tooltip: ttip('Coaching',                '730/2995') },
      { width: 50,  tooltip: ttip('Decision Making',          '40/2995') },
    ],
  },
  {
    title: 'Onboarding',
    points: 480,
    segments: [
      { width: 167, tooltip: ttip('First Week Plan',         '440/2995') },
      { width: 131, tooltip: ttip('Mentor Pairing',           '30/2995') },
      { width: 50,  tooltip: ttip('Tooling Setup',            '10/2995') },
    ],
  },
]

function normaliseSegment(seg) {
  if (typeof seg === 'number') return { width: seg }
  return seg
}

const DEFAULT_AXIS = [
  { value: 0,    x: 195 },
  { value: 660,  x: 292.5 },
  { value: 1320, x: 400 },
  { value: 1980, x: 508.5 },
  { value: 2640, x: 616.5 },
  { value: 3300, x: 725.5 },
]

export default function MyProgressInfoBlock({
  title = 'Skill Points',
  skills = DEFAULT_SKILLS,
  axisStops = DEFAULT_AXIS,
  onImprove,
  className = '',
}) {
  return (
    <div
      className={[
        'relative w-[845px] h-[761px] bg-white rounded-[20px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Header — H4 + 20px InfoIcon */}
      <div className="absolute left-[41px] top-[33px] flex items-center gap-[12px]">
        <h4 className="text-h4 font-demibold leading-[21.9px] text-black whitespace-nowrap">
          {title}
        </h4>
        <InfoIcon size={20} />
      </div>

      {/* Left column — SkillsPointBlock stack */}
      <div className="absolute left-[41px] top-[93px] flex flex-col gap-[48px] items-start">
        {skills.map(({ title: skillTitle, points }) => (
          <SkillsPointBlock
            key={skillTitle}
            title={skillTitle}
            subtitle={`${points} total points`}
            onImprove={onImprove ? () => onImprove(skillTitle) : undefined}
          />
        ))}
      </div>

      {/* Vertical gridlines + axis labels — pastel coloured per
          design call (Figma's static export reads as light grey but
          the production fill is `bg-pastel` so the gridlines blend
          with the chart palette). Each stop renders as a flex
          column: 1px × 611px line, 8px gap, 10px DemiBold label. */}
      {axisStops.map(({ value, x }) => (
        <div
          key={value}
          className="absolute top-[81px] flex flex-col items-center gap-[8px] -translate-x-1/2"
          style={{ left: x }}
        >
          <div className="w-px h-[611px] bg-pastel" />
          <p className="text-xxs-strong font-demibold leading-[14px] text-black text-center whitespace-nowrap">
            {value}
          </p>
        </div>
      ))}

      {/* Bar chart — 5 rows, 95px gap.
          Each row: segments separated by explicit 2px `bg-white`
          dividers (matches Figma's DOM structure). The last
          segment in every row gets `rounded`. Each segment is
          wrapped in a `relative group` so its tooltip can absolute-
          position above and reveal on `:hover`. */}
      <div className="absolute left-[195px] top-[117px] flex flex-col gap-[95px]">
        {skills.map(({ title: skillTitle, segments }) => (
          <div key={skillTitle} className="flex items-start">
            {segments.map((seg, i) => {
              const { width, tooltip } = normaliseSegment(seg)
              const isLast = i === segments.length - 1
              return (
                <Fragment key={i}>
                  {i > 0 && <div className="bg-white h-[30px] w-[2px]" />}
                  <div className="relative group" style={{ width: `${width}px` }}>
                    <SkillsProgressBarBlock
                      width={width}
                      rounded={isLast}
                    />
                    {tooltip && (
                      <div
                        className="absolute bottom-full left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30"
                      >
                        <Tooltip text={tooltip} size="Big" align="Center" />
                      </div>
                    )}
                  </div>
                </Fragment>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
