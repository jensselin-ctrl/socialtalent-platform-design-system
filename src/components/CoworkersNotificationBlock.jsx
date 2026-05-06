import { ArrowRightIcon } from '../Icons'
import Avatar from './Avatar'
import Button from './Button'

export default function CoworkersNotificationBlock({
  state = 'new',
  body,
  time = '1 hour ago',
  kudosTarget,
  initials = 'SD',
  onSendKudos,
  className = '',
}) {
  const isNew = state === 'new'
  const isKudosSent = state === 'kudosSent'
  const gapClass = isKudosSent ? 'gap-[22px]' : 'gap-[18px]'

  return (
    <div
      className={`relative flex items-center ${gapClass} px-[24px] py-[22px] rounded-[20px] ring-1 ring-inset ring-black w-[628px] ${isNew ? 'bg-pear' : 'bg-white'} ${className}`}
    >
      <Avatar variant="big" initials={initials} />

      <div className="flex flex-col gap-[16px] items-start w-[480px]">
        <div className="flex flex-col gap-[6px] items-start">
          <p className="text-sm font-regular leading-[18px] text-black w-[480px]">
            {body}
          </p>

          {isKudosSent ? (
            <div className="flex items-center gap-[8px]">
              <p className="text-xs-strong font-demibold leading-[14px] text-black whitespace-nowrap">
                {time}
              </p>
              <span
                aria-hidden="true"
                className="size-[4px] rounded-full bg-black"
              />
              <p className="text-xs-strong font-demibold leading-[14px] text-black whitespace-nowrap">
                Kudos has been sent{kudosTarget ? ` to ${kudosTarget}` : ''}
              </p>
            </div>
          ) : (
            <p className="text-xs-strong font-demibold leading-[14px] text-black whitespace-nowrap">
              {time}
            </p>
          )}
        </div>

        {!isKudosSent && (
          <Button
            variant="secondary"
            size="small"
            onClick={onSendKudos}
            iconRight={<ArrowRightIcon />}
          >
            Send a kudos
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
