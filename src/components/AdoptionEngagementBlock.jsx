import {
  PlatformIcon,
  Hire1Icon,
  InterviewingIcon,
  FeedbackIcon,
  VideoIcon,
  AiPoweredIcon,
} from '../Icons'
import IconBlockHeader from './IconBlockHeader'
import ToolUsageBlock from './ToolUsageBlock'

const DEFAULT_TILES = [
  { icon: <Hire1Icon size={32} />,        value: '184', label: 'Roles Created' },
  { icon: <InterviewingIcon size={32} />, value: '612', label: 'Interviews conducted' },
  { icon: <FeedbackIcon size={32} />,     value: '210', label: 'Pieces of feedback given' },
  { icon: <VideoIcon size={32} />,        value: '152', label: 'Episodes watched' },
  { icon: <AiPoweredIcon size={32} />,    value: '112', label: 'Activities completed' },
]

export default function AdoptionEngagementBlock({
  title = 'Adoption and engagement',
  headerIcon = <PlatformIcon size={32} />,
  subtitle = 'Track how the interview intelligence platform tool has been used',
  tiles = DEFAULT_TILES,
  stretch = false,
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-[20px] p-[32px] w-[1280px] flex flex-col items-end ${className}`}
    >
      <div className="flex flex-col gap-[40px] items-start shrink-0">
        <div className="flex flex-col gap-[2px] items-start shrink-0">
          <IconBlockHeader icon={headerIcon} label={title} />
          <div className="pl-[56px]">
            <p className="text-sm font-regular text-black whitespace-nowrap">
              {subtitle}
            </p>
          </div>
        </div>
        <div
          className={`flex gap-[24px] items-start shrink-0 ${stretch ? 'w-[1216px]' : ''}`}
        >
          {tiles.map((tile, i) => (
            <ToolUsageBlock
              key={i}
              icon={tile.icon}
              value={tile.value}
              label={tile.label}
              stretch={stretch}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
