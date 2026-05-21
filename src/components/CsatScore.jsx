import { HeartFilledIcon } from '../Icons'

/**
 * CsatScore — content-information CSAT (loved-this-content) score
 *
 * Figma node 9440-15233 — "Content information pop up / CSAT Score".
 * 60px emerald heart with a centred white percentage + a DemiBold H4 caption
 * to its right, separated by 12px.
 *
 * Props:
 *   value     number | string  — percentage shown over the heart (default 100)
 *   label     string           — caption beside the heart (default "of learners loved this content")
 *   className string
 */
export default function CsatScore({
  value = 100,
  label = 'of learners loved this content',
  className = '',
}) {
  const valueText = typeof value === 'number' ? `${value}%` : value

  return (
    <div
      className={[
        'flex items-center gap-[12px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="relative size-[60px] flex flex-col items-center px-[12px] pt-[16px]">
        <HeartFilledIcon size={60} color="#147D5C" className="absolute left-0 top-0" />
        <p className="relative text-accent font-demibold text-white whitespace-nowrap">
          {valueText}
        </p>
      </div>
      <p className="text-h4 font-demibold text-black whitespace-nowrap">
        {label}
      </p>
    </div>
  )
}
