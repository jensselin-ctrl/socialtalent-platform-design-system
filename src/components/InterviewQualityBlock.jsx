import { useState } from 'react'
import { InterviewingIcon } from '../Icons'
import IconBlockHeader from './IconBlockHeader'
import InterviewMetricsBlock from './InterviewMetricsBlock'
import BarGraph from './BarGraph'
import Histogram from './Histogram'
import ViewByToggle from './ViewByToggle'
import PrevNextRow from './PrevNextRow'

const DEFAULT_KPIS = [
  {
    progress: 84,
    label: 'Average hiring plan coverage rate.',
    tooltip: '% of interview guide focus areas covered during an interview on average',
  },
  {
    progress: 7.6,
    tone: 'negative',
    label: 'Interviews with risky behaviours.',
    tooltip: '% of interviews where risky questions were asked or risky behaviours displayed',
  },
  {
    progress: 52,
    label: 'Average candidate talk ratio.',
    tooltip: '% of time candidates talked during an interview on average',
  },
]

// Per-type tooltip helpers — each bar's hover text is `{role}\n{metric}:
// {value}%`. Mirrors the Figma 15932-42007 "tooltip" pattern used across
// the Insights surface (ocean bg, white text, downward caret, multi-line).
const tipHC = (role, value) => `${role}\nHiring plan coverage: ${value}%`
const tipRI = (role, value) => `${role}\nRisky interviews: ${value}%`
const tipCT = (role, value) => `${role}\nCandidate talk ratio: ${value}%`

const DEFAULT_BAR_BARS = {
  hiringCriteria: [
    { value: 79, label: 'Software Engineer',     tooltip: tipHC('Software Engineer', 79) },
    { value: 92, label: 'Product Manager',       tooltip: tipHC('Product Manager', 92) },
    { value: 75, label: 'Sales Representative',  tooltip: tipHC('Sales Representative', 75) },
    { value: 84, label: 'Product Designer',      tooltip: tipHC('Product Designer', 84) },
    { value: 84, label: 'HR manager',            tooltip: tipHC('HR manager', 84) },
    { value: 92, label: 'Product Designer',      tooltip: tipHC('Product Designer', 92) },
    { value: 75, label: 'Customer Success Rep',  tooltip: tipHC('Customer Success Rep', 75) },
    { value: 84, label: 'Front-end Engineer',    tooltip: tipHC('Front-end Engineer', 84) },
  ],
  riskyInterviews: [
    { value: 5,  label: 'Software Engineer',     tooltip: tipRI('Software Engineer', 5) },
    { value: 9,  label: 'Product Manager',       tooltip: tipRI('Product Manager', 9) },
    { value: 3,  label: 'Sales Representative',  tooltip: tipRI('Sales Representative', 3) },
    { value: 5,  label: 'Product Designer',      tooltip: tipRI('Product Designer', 5) },
    { value: 2,  label: 'HR manager',            tooltip: tipRI('HR manager', 2) },
    { value: 13, label: 'Product Designer',      tooltip: tipRI('Product Designer', 13) },
    { value: 2,  label: 'Customer Success Rep',  tooltip: tipRI('Customer Success Rep', 2) },
    { value: 3,  label: 'Front-end Engineer',    tooltip: tipRI('Front-end Engineer', 3) },
  ],
  candidateTalk: [
    { value: 43, label: 'Software Engineer',     tooltip: tipCT('Software Engineer', 43) },
    { value: 60, label: 'Product Manager',       tooltip: tipCT('Product Manager', 60) },
    { value: 51, label: 'Sales Representative',  tooltip: tipCT('Sales Representative', 51) },
    { value: 47, label: 'Product Designer',      tooltip: tipCT('Product Designer', 47) },
    { value: 39, label: 'HR manager',            tooltip: tipCT('HR manager', 39) },
    { value: 68, label: 'Product Designer',      tooltip: tipCT('Product Designer', 68) },
    { value: 39, label: 'Customer Success Rep',  tooltip: tipCT('Customer Success Rep', 39) },
    { value: 50, label: 'Front-end Engineer',    tooltip: tipCT('Front-end Engineer', 50) },
  ],
}

const DEFAULT_HISTOGRAMS = [
  {
    title: 'Hiring plan coverage',
    caption: 'Interview distribution by coverage.',
    type: 'hiringCriteria',
    yMax: 300,
    yLabels: [300, 225, 150, 75, 0],
    xAxisTitle: 'Coverage rate',
    bars: [
      { binLabel: '< 40%',   value: 19,  tooltip: 'Coverage < 40%\n19 interviews'   },
      { binLabel: '40–55%',  value: 53,  tooltip: 'Coverage 40–55%\n53 interviews'  },
      { binLabel: '55–70%',  value: 105, tooltip: 'Coverage 55–70%\n105 interviews' },
      { binLabel: '70–85%',  value: 116, tooltip: 'Coverage 70–85%\n116 interviews' },
      { binLabel: '85–100%', value: 254, tooltip: 'Coverage 85–100%\n254 interviews' },
    ],
  },
  {
    title: 'Interviews with risky behaviours',
    caption: 'Interview distribution by number of red flags.',
    type: 'riskyInterviews',
    yMax: 640,
    yLabels: [640, 480, 320, 160, 0],
    xAxisTitle: 'Number of red flags',
    bars: [
      { binLabel: '0',  value: 564, tooltip: '0 red flags\n564 interviews' },
      { binLabel: '1',  value: 33,  tooltip: '1 red flag\n33 interviews'   },
      { binLabel: '2',  value: 21,  tooltip: '2 red flags\n21 interviews'  },
      { binLabel: '3',  value: 12,  tooltip: '3 red flags\n12 interviews'  },
      { binLabel: '4',  value: 9,   tooltip: '4 red flags\n9 interviews'   },
      { binLabel: '5+', value: 6,   tooltip: '5+ red flags\n6 interviews'  },
    ],
  },
  {
    title: 'Candidate talk ratio',
    caption: 'Interview distribution by coverage.',
    type: 'candidateTalk',
    yMax: 300,
    yLabels: [300, 225, 150, 75, 0],
    xAxisTitle: 'Candidate talk ratio',
    bars: [
      { binLabel: '< 40%',   value: 37,  tooltip: 'Talk ratio < 40%\n37 interviews'   },
      { binLabel: '40–55%',  value: 60,  tooltip: 'Talk ratio 40–55%\n60 interviews'  },
      { binLabel: '55–70%',  value: 85,  tooltip: 'Talk ratio 55–70%\n85 interviews'  },
      { binLabel: '70–85%',  value: 92,  tooltip: 'Talk ratio 70–85%\n92 interviews'  },
      { binLabel: '85–100%', value: 240, tooltip: 'Talk ratio 85–100%\n240 interviews' },
    ],
  },
]

const DEFAULT_BAR_SECTIONS = [
  { title: 'Hiring plan coverage',           caption: 'Average % by role.', type: 'hiringCriteria' },
  { title: 'Interviews with risky behaviours', caption: '% by role.',         type: 'riskyInterviews' },
  { title: 'Candidate talk ratio',           caption: '% by role.',         type: 'candidateTalk' },
]

export default function InterviewQualityBlock({
  type = 'roles',
  toggle = false,
  toggleValue,
  onToggleChange,
  title = 'Interview quality',
  subtitle = 'Key performance indicators for interview quality and effectiveness.',
  headerIcon = <InterviewingIcon size={32} />,
  kpis = DEFAULT_KPIS,
  className = '',
}) {
  // Uncontrolled toggle fallback so the segmented control works out of the
  // box in showcases / standalone usage.
  const [internalToggle, setInternalToggle] = useState(
    type === 'frequency' ? 'Frequency' : 'Roles',
  )
  const activeToggle = toggleValue ?? internalToggle
  const handleToggleChange = (next) => {
    if (toggleValue === undefined) setInternalToggle(next)
    onToggleChange?.(next)
  }

  const isFrequency = type === 'frequency'
  const showNextLinks = type === 'rolesMore'

  return (
    <div
      className={`bg-white rounded-[20px] p-[32px] w-[1280px] flex flex-col items-end ${className}`}
    >
      <div className="flex flex-col gap-[60px] items-start shrink-0">
        {/* Header section: IconBlockHeader + subtitle + KPI row.
            When toggle=true the header column + ViewByToggle sit in a
            justify-between row so the toggle hugs the right edge. */}
        <div
          className={
            toggle
              ? 'flex items-start justify-between w-full'
              : 'flex flex-col gap-[40px] items-start shrink-0'
          }
        >
          {toggle ? (
            <>
              <div className="flex flex-col gap-[40px] items-start shrink-0">
                <HeaderColumn
                  icon={headerIcon}
                  title={title}
                  subtitle={subtitle}
                />
                <InterviewMetricsBlock size="long" items={kpis} />
              </div>
              <ViewByToggle
                value={activeToggle}
                onChange={handleToggleChange}
              />
            </>
          ) : (
            <>
              <HeaderColumn
                icon={headerIcon}
                title={title}
                subtitle={subtitle}
              />
              <InterviewMetricsBlock size="long" items={kpis} />
            </>
          )}
        </div>

        {/* Chart sections — 3 of either BarGraph or Histogram. In
            `rolesMore` mode each section also gets a PrevNextRow below the
            chart, with position derived from index: first / middle / last. */}
        {isFrequency
          ? DEFAULT_HISTOGRAMS.map((s, i) => (
              <ChartSection
                key={i}
                title={s.title}
                caption={s.caption}
                paginatorPosition={null}
              >
                <Histogram
                  type={s.type}
                  bars={s.bars}
                  yMax={s.yMax}
                  yLabels={s.yLabels}
                  yAxisTitle="Number of interviews"
                  xAxisTitle={s.xAxisTitle}
                />
              </ChartSection>
            ))
          : DEFAULT_BAR_SECTIONS.map((s, i, arr) => {
              const paginatorPosition = showNextLinks
                ? i === 0
                  ? 'first'
                  : i === arr.length - 1
                    ? 'last'
                    : 'middle'
                : null
              return (
                <ChartSection
                  key={i}
                  title={s.title}
                  caption={s.caption}
                  paginatorPosition={paginatorPosition}
                >
                  <BarGraph type={s.type} bars={DEFAULT_BAR_BARS[s.type]} />
                </ChartSection>
              )
            })}
      </div>
    </div>
  )
}

function HeaderColumn({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col gap-[2px] items-start shrink-0">
      <IconBlockHeader icon={icon} label={title} />
      <div className="pl-[56px]">
        <p className="text-sm font-regular text-black whitespace-nowrap">
          {subtitle}
        </p>
      </div>
    </div>
  )
}

function ChartSection({ title, caption, paginatorPosition, children }) {
  return (
    <div className="flex flex-col gap-[24px] items-start shrink-0">
      {/* Section title + caption — 403px column per Figma */}
      <div className="flex flex-col gap-[2px] items-start text-black w-[403px]">
        <p className="text-h4 font-demibold leading-[21.9px] w-full">{title}</p>
        <p className="text-sm font-regular leading-[18px] w-full">{caption}</p>
      </div>
      {children}
      {paginatorPosition && <PrevNextRow position={paginatorPosition} />}
    </div>
  )
}
