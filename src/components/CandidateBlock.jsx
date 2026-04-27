/**
 * CandidateBlock — Hire-page candidate row (Figma node 12827-2587).
 *
 * 1062px bordered row with `CandidateHeader` (link variant) on the left,
 * a primary "Review interviews" CTA on the right, and an optional 32px
 * `DotsMenu` with edit/delete actions.
 *
 * Two Figma variants:
 *   - 'default' (`edit={true}`)  — CTA + 3-dots menu
 *   - 'noEdit'  (`edit={false}`) — CTA only (interviewer/viewer mode)
 *
 * Atomic composition: `CandidateHeader` + `Button` (primary, ArrowRightIcon)
 * + `DotsMenu`.
 */
import Button from './Button'
import CandidateHeader from './CandidateHeader'
import DotsMenu from './DotsMenu'
import { ArrowRightIcon } from '../Icons'

const DEFAULT_MENU_OPTIONS = ['Edit candidate', 'Delete this candidate']

export default function CandidateBlock({
  name = 'Ethan Sunburst',
  initials,
  linkLabel = 'Link to ATS profile, CV, Linkedin profile:',
  linkHref = 'https://www.linkedin.com/Ethan_Sunburst/',
  linkText,
  ctaLabel = 'Review interviews',
  onReview,
  edit = true,
  menuOptions = DEFAULT_MENU_OPTIONS,
  onMenuSelect,
  width = 1062,
  className = '',
}) {
  return (
    <div
      className={`border border-black rounded-[5px] bg-white pt-[32px] pr-[24px] pb-[24px] pl-[32px] flex items-center justify-between ${className}`}
      style={{ width }}
    >
      <CandidateHeader
        variant="link"
        name={name}
        initials={initials}
        linkLabel={linkLabel}
        linkHref={linkHref}
        linkText={linkText}
      />

      <div className="flex items-center gap-[24px]">
        <Button onClick={onReview} iconRight={<ArrowRightIcon size={16} />}>
          {ctaLabel}
        </Button>
        {edit && (
          <DotsMenu
            options={menuOptions}
            onSelect={onMenuSelect}
            ariaLabel="Candidate options"
          />
        )}
      </div>
    </div>
  )
}
