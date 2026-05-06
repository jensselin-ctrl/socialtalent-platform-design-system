import {
  ChecklistCircleIcon,
  CertificateIcon,
  MissionBadgeIcon,
  LinkedinIcon,
  DownloadIcon,
} from '../Icons'
import IconActionButton from './IconActionButton'

export default function AchievementBlock({
  type = 'certificate',
  title = 'How to manage Multigenerational teams',
  awardedDate = '19th Dec 2023',
  onLinkedinClick,
  onDownloadClick,
  className = '',
}) {
  const isBadge = type === 'badge'

  return (
    <div
      className={`bg-white rounded-[20px] overflow-hidden flex flex-col items-center pb-[16px] w-[302px] ${className}`}
    >
      <div className="flex flex-col gap-[32px] items-center">
        <div
          className={`w-[302px] h-[160px] flex items-center justify-center ${isBadge ? 'bg-gradient-3' : 'bg-gradient-1'}`}
        >
          {isBadge ? (
            <MissionBadgeIcon
              size={76}
              className="[&_path:first-of-type]:fill-white [&_path:last-of-type]:fill-transparent"
            />
          ) : (
            <CertificateIcon size={100} color="#FFFFFF" />
          )}
        </div>
        <div className="flex flex-col gap-[16px] items-end">
          <div className="flex flex-col gap-[6px] items-start">
            <p className="font-demibold text-accent text-black w-[260px]">{title}</p>
            <div className="flex gap-[10px] items-center">
              <ChecklistCircleIcon size={16} className="[&_circle]:fill-emerald" />
              <p className="font-regular text-xs text-black whitespace-nowrap">
                Awarded on {awardedDate}
              </p>
            </div>
          </div>
          <div className="flex gap-[8px] items-start">
            <IconActionButton
              icon={<LinkedinIcon size={20} />}
              label="Share to LinkedIn"
              onClick={onLinkedinClick}
            />
            <IconActionButton
              icon={<DownloadIcon size={20} />}
              label="Download"
              onClick={onDownloadClick}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
