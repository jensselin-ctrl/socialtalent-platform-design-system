/**
 * InterviewMethodBlock — "Where to do interview" content stage
 *
 * Used inside the Launch-interview popup (Figma node 16399-43793).
 * Renders a short instruction line above a vertical stack of bordered
 * method-picker rows: video-call providers (Microsoft Teams, Zoom) with
 * a trailing "open in new window" glyph, plus an in-person option with
 * a trailing right arrow.
 *
 * Layout is fixed at 390px wide (full-width rows stack with a 16px gap
 * below the instruction line).
 *
 * Props
 *   prompt   string       — instruction text (default: Figma wording)
 *   methods  Method[]     — list of rows to render. Each item:
 *                             { id, label, icon, trailing? ('external'|'arrow'), onClick? }
 *                           `trailing` defaults to 'external' for video and 'arrow'
 *                           for anything else; pass explicitly to override.
 *   onSelect (id) => void — called when any row is clicked (id from the method)
 *   className string
 *
 * Convenience: if `methods` is omitted, the default Figma set (Teams /
 * Zoom / In-person interview) is rendered.
 */

import {
  MicrosoftTeamsLogo, ZoomLogo, StIcon,
  ArrowRightIcon, OpenInNewWindowIcon,
} from '../Icons'

const DEFAULT_METHODS = [
  {
    id: 'teams',
    label: 'Microsoft teams',
    icon: <MicrosoftTeamsLogo size={24} />,
    trailing: 'external',
  },
  {
    id: 'zoom',
    label: 'Zoom',
    icon: <ZoomLogo size={24} />,
    trailing: 'external',
  },
  {
    id: 'in-person',
    label: 'In person interview',
    icon: <StIcon size={24} className="text-emerald" />,
    trailing: 'arrow',
  },
]

function MethodRow({ label, icon, trailing = 'external', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-center justify-between w-full',
        'border border-black rounded-[5px] bg-white',
        'px-[20px] py-[16px]',
        'hover:bg-frost transition-colors',
      ].join(' ')}
    >
      <span className="flex items-center gap-[20px]">
        <span className="shrink-0 size-[24px] flex items-center justify-center">
          {icon}
        </span>
        <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
          {label}
        </span>
      </span>
      {trailing === 'arrow'
        ? <ArrowRightIcon size={24} className="text-black shrink-0" />
        : <OpenInNewWindowIcon size={24} className="text-black shrink-0" />
      }
    </button>
  )
}

export default function InterviewMethodBlock({
  prompt = 'Please select where you want to launch your interview.',
  methods = DEFAULT_METHODS,
  onSelect,
  className = '',
}) {
  return (
    <div
      className={[
        'flex flex-col gap-[24px] items-start w-[390px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {prompt && (
        <p className="text-sm font-regular text-black leading-[18px] text-center w-full">
          {prompt}
        </p>
      )}
      <div className="flex flex-col gap-[16px] items-start w-full">
        {methods.map((m) => (
          <MethodRow
            key={m.id ?? m.label}
            label={m.label}
            icon={m.icon}
            trailing={m.trailing}
            onClick={() => {
              m.onClick?.()
              onSelect?.(m.id ?? m.label)
            }}
          />
        ))}
      </div>
    </div>
  )
}
