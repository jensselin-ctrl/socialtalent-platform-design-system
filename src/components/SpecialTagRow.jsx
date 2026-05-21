import PresentedByBadge from './PresentedByBadge'
import InfoBar from './InfoBar'
import ContentMetaRow from './ContentMetaRow'
import { BetaIcon } from '../Icons'

/**
 * SpecialTagRow — leading tag chip + vertical divider + content meta row
 *
 * Figma node 9499-24704 — "Content information pop up / Special tagging".
 * Three type variants × three content types = 9 Figma variants in one
 * data-driven component:
 *
 *   type="coBranding"  — `PresentedByBadge` (40px tall) + 40px divider + meta row, 20px outer gap
 *   type="new"         — `InfoBar type="new"` (24px) + 24px divider + meta row, 16px outer gap
 *   type="beta"        — `BetaIcon` outlined pill + 24px divider + meta row, 16px outer gap
 *
 * The right-side meta row is the canonical `ContentMetaRow` (LP / Mission /
 * Course type icon + label, pipe, clock + duration, pipe, AI icon + activity
 * count). Defaults match the Figma seed copy (LP → 1 hr 35 mins / 6, Mission
 * → 55 mins / 4, Course → 25 mins / 2).
 *
 * Props:
 *   type         'coBranding' | 'new' | 'beta'         default 'coBranding'
 *   contentType  'lp' | 'mission' | 'course'           default 'lp'
 *   duration     string                                — overrides the per-contentType default
 *   activities   number                                — overrides the per-contentType default
 *   logo         PresentedByBadge logo key             default 'ericsson' (co-branding only)
 *   className    string
 */

const CONTENT_TYPE_CONFIG = {
  lp:      { metaType: 'learning-path', duration: '1 hr 35 mins', activities: 6 },
  mission: { metaType: 'mission',       duration: '55 mins',      activities: 4 },
  course:  { metaType: 'course',        duration: '25 mins',      activities: 2 },
}

const Divider = ({ height }) => (
  <div
    aria-hidden="true"
    className="w-px bg-black shrink-0"
    style={{ height: `${height}px` }}
  />
)

export default function SpecialTagRow({
  type = 'coBranding',
  contentType = 'lp',
  duration,
  activities,
  logo = 'ericsson',
  className = '',
}) {
  const meta = CONTENT_TYPE_CONFIG[contentType] ?? CONTENT_TYPE_CONFIG.lp

  const isCoBranding = type === 'coBranding'
  const outerGap     = isCoBranding ? 'gap-[20px]' : 'gap-[16px]'
  const dividerH     = isCoBranding ? 40 : 24

  const renderLeading = () => {
    if (type === 'coBranding') return <PresentedByBadge logo={logo} />
    if (type === 'new')        return <InfoBar type="new" />
    return <BetaIcon />
  }

  return (
    <div className={`flex items-center ${outerGap} ${className}`}>
      {renderLeading()}
      <Divider height={dividerH} />
      <ContentMetaRow
        type={meta.metaType}
        duration={duration ?? meta.duration}
        badge="ai"
        activities={activities ?? meta.activities}
      />
    </div>
  )
}
