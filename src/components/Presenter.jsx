import PresenterImageCircle from './PresenterImageCircle'
import hollyImg from '../prototype-images/HollyFawcett.png'

/**
 * Presenter — content-information presenter row
 *
 * Figma node 9423-13322 — "Content information pop up / Presenter".
 * 60px circular presenter photo + name + role title, laid out in a
 * 24px-gap row.
 *
 * Props:
 *   src        string  — image URL passed through to PresenterImageCircle
 *                        (defaults to the Holly Fawcett prototype image so
 *                        every Presenter renders with a real circle, even
 *                        when nested dropdowns omit the prop)
 *   alt        string  — accessible alt text for the photo
 *   name       string  — DemiBold 16/20 black
 *   role       string  — Regular 14/18 black, wraps inside a 376px column
 *   className  string
 */
export default function Presenter({
  src = hollyImg,
  alt = '',
  name = 'Holly Fawcett',
  role = 'SocialTalent Expert',
  className = '',
}) {
  return (
    <div
      className={[
        'flex items-center gap-[24px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <PresenterImageCircle size="big" src={src} alt={alt} />
      <div className="flex flex-col items-start gap-[8px] text-black">
        <p className="text-accent font-demibold">{name}</p>
        <p className="text-sm font-regular w-[376px]">{role}</p>
      </div>
    </div>
  )
}
