/**
 * CandidateHeader — Hire-page candidate identity row (Figma node 12727-1136).
 *
 * 40px initials avatar (black-75 bg, white 16px Medium initials) + name block.
 *
 * Two variants:
 *   - 'default' → 18px DemiBold name above 14px Regular role line
 *   - 'link'    → 18px DemiBold name above 12px row "Link to ATS profile, CV,
 *                 Linkedin profile:" + blue underlined link
 *
 * Atomic composition: reuses `Avatar variant="big"` (40px, black-75, 16px
 * Medium) — matches Figma's initials block exactly.
 */
import Avatar from './Avatar'

export default function CandidateHeader({
  variant = 'default',
  name = 'Ethan Sunburst',
  initials,
  role = 'Product marketing manager',
  linkLabel = 'Link to ATS profile, CV, Linkedin profile:',
  linkHref = '#',
  linkText,
  className = '',
}) {
  const isLink = variant === 'link'
  const computedInitials =
    initials ??
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase()

  return (
    <div className={`flex gap-[24px] items-start ${className}`}>
      <Avatar variant="big" initials={computedInitials} />

      <div className={`flex flex-col items-start ${isLink ? 'gap-[8px]' : 'gap-[2px]'}`}>
        <p className="text-h4 font-demibold leading-[21.9px] text-black whitespace-nowrap">
          {name}
        </p>

        {isLink ? (
          <div className="flex gap-[6px] items-start text-xs leading-[14px]">
            <p className="font-demibold text-black whitespace-nowrap">{linkLabel}</p>
            <a
              href={linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-regular text-link underline max-w-[360px] break-all"
            >
              {linkText ?? linkHref}
            </a>
          </div>
        ) : (
          <p className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
            {`Role: ${role}`}
          </p>
        )}
      </div>
    </div>
  )
}
