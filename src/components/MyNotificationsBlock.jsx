import { MissionBadgeIcon, StIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'
import Button from './Button'

function PlayInCircle({ size = 12 }) {
  return (
    <PlayFilledSvg
      width={size}
      height={size}
      aria-hidden="true"
      className="[&_circle]:fill-white [&_path]:fill-emerald shrink-0"
    />
  )
}

export default function MyNotificationsBlock({
  type = 'New',
  body,
  time = '1 hour ago',
  cta,
  icon,
  className = '',
}) {
  const isNew = type === 'New'

  const leadingIcon =
    icon ??
    (cta ? (
      <MissionBadgeIcon size={36} />
    ) : (
      <StIcon size={36} color="#00A75D" />
    ))

  return (
    <div
      className={`relative flex gap-[22px] items-center px-[24px] py-[22px] rounded-[20px] ring-1 ring-inset ring-black w-[628px] ${isNew ? 'bg-pear' : 'bg-white'} ${className}`}
    >
      <div className="shrink-0">{leadingIcon}</div>

      <div className="flex flex-col gap-[16px] items-start w-[480px]">
        <div className="flex flex-col gap-[6px] items-start">
          <p className="text-sm font-regular leading-[18px] text-black w-[480px]">
            {body}
          </p>
          <p className="text-xs-strong font-demibold leading-[14px] whitespace-nowrap text-black">
            {time}
          </p>
        </div>

        {cta && (
          <Button
            size="small"
            onClick={cta.onClick}
            iconRight={<PlayInCircle />}
          >
            {cta.label}
          </Button>
        )}
      </div>

      {isNew && (
        <span
          aria-hidden="true"
          className="absolute right-[24px] top-1/2 -translate-y-1/2 size-[8px] rounded-full bg-leaf"
        />
      )}
    </div>
  )
}
