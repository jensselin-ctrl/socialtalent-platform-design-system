/**
 * PresentedByBadge — "Presented by:" label + partner logo badge
 *
 * Light grey pill showing "Presented by:" above the partner company logo.
 * SVGs are imported from src/Icons/svg/other-company-logos/ and rendered
 * at height 24px (scaled from native 40px viewBox).
 *
 * Props:
 *   logo      'ericsson' | 'accenture' | 'avanade' | 'cloudnova' | 'equinix'
 *             default: 'ericsson'
 *   className string
 */

import EricssonSvg  from '../Icons/svg/other-company-logos/ericsson.svg?react'
import AccentureSvg from '../Icons/svg/other-company-logos/accenture.svg?react'
import AvanadeSvg   from '../Icons/svg/other-company-logos/avanade.svg?react'
import CloudnovaSvg from '../Icons/svg/other-company-logos/cloudnova.svg?react'
import EquinixSvg   from '../Icons/svg/other-company-logos/equinix.svg?react'

const LOGOS = {
  ericsson:  EricssonSvg,
  accenture: AccentureSvg,
  avanade:   AvanadeSvg,
  cloudnova: CloudnovaSvg,
  equinix:   EquinixSvg,
}

export default function PresentedByBadge({ logo = 'ericsson', className = '' }) {
  const LogoSvg = LOGOS[logo] ?? LOGOS.ericsson

  return (
    <div className={`inline-flex flex-col items-start bg-black-5 rounded-[5px] px-[12px] py-[6px] ${className}`}>
      <span className="text-xxs-strong font-demibold text-black whitespace-nowrap">
        Presented by:
      </span>
      <LogoSvg height={24} width="auto" aria-label={logo} />
    </div>
  )
}
