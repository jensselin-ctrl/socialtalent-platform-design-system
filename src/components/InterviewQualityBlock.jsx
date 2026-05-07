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

const DEFAULT_BAR_BARS = {
  hiringCriteria: [
    { value: 79, label: 'Software Engineer' },
    { value: 92, label: 'Product Manager' },
    { value: 75, label: 'Sales Representative' },
    { value: 84, label: 'Product Designer' },
    { value: 84, label: 'HR manager' },
    { value: 92, label: 'Product Designer' },
    { value: 75, label: 'Customer Success Rep' },
    { value: 84, label: 'Front-end Engineer' },
  ],
  riskyInterviews: [
    { value: 5,  label: 'Software Engineer' },
    { value: 9,  label: 'Product Manager' },
    { value: 3,  label: 'Sales Representative' },
    { value: 5,  label: 'Product Designer' },
    { value: 2,  label: 'HR manager' },
    { value: 13, label: 'Product Designer' },
    { value: 2,  label: 'Customer Success Rep' },
    { value: 3,  label: 'Front-end Engineer' },
  ],
  candidateTalk: [
    { value: 43, label: 'Software Engineer' },
    { value: 60, label: 'Product Manager' },
    { value: 51, label: 'Sales Representative' },
    { value: 47, label: 'Product Designer' },
    { value: 39, label: 'HR manager' },
    { value: 68, label: 'Product Designer' },
    { value: 39, label: 'Customer Success Rep' },
    { value: 50, label: 'Front-end Engineer' },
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
      { binLabel: '< 40%',   value: 19  },
      { binLabel: '40–55%',  value: 53  },
      { binLabel: '55–70%',  value: 105 },
      { binLabel: '70–85%',  value: 116 },
      { binLabel: '85–100%', value: 254 },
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
      { binLabel: '0',  value: 564 },
      { binLabel: '1',  value: 33  },
      { binLabel: '2',  value: 21  },
      { binLabel: '3',  value: 12  },
      { binLabel: '4',  value: 9   },
      { binLabel: '5+', value: 6   },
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
      { binLabel: '< 40%',   value: 37  },
      { binLabel: '40–55%',  value: 60  },
      { binLabel: '55–70%',  value: 85  },
      { binLabel: '70–85%',  value: 92  },
      { binLabel: '85–100%', value: 240 },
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
