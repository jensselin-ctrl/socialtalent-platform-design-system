/**
 * CandidateNavRow — Candidate selector row for post-interview review
 * (Figma node 13608-9176, 3 states: default / hover / Selected).
 *
 * Compact 16px round avatar/disc + 14px DemiBold name, in a 10px-rounded
 * pill with px-16 py-8. Used in the post-interview review flow to navigate
 * between candidates — the list shows every candidate the reviewer is
 * working through, with the active one in the `Selected` state.
 *
 *   - default  — `bg-white`, transparent border (resting state)
 *   - hover    — `bg-pear` (#E2FFDC), more saturated; CSS hover when not
 *                selected and `onClick` is set
 *   - selected — `bg-frost` (#EBF5EB), the lighter "current row" tone
 *
 * Atomic composition: pure layout primitive. The avatar slot accepts any
 * 16px node — pass `<Avatar variant="…" />` (when a 16px size is added),
 * a `<PresenterImageCircle />` at 16px, or omit it for the default forest
 * placeholder disc that matches the Figma reference.
 */

export default function CandidateNavRow({
  name = 'Ethan Sunburst',
  avatar,
  selected = false,
  onClick,
  className = '',
}) {
  const bgClass = selected
    ? 'bg-frost'
    : onClick
      ? 'bg-white hover:bg-pear'
      : 'bg-white'

  const Component = onClick ? 'button' : 'div'

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-pressed={onClick ? selected : undefined}
      className={`inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-[10px] transition-colors ${bgClass} ${className}`}
    >
      {avatar !== undefined ? (
        avatar
      ) : (
        <span className="inline-flex shrink-0 size-[16px] rounded-full bg-forest" />
      )}
      <span className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
        {name}
      </span>
    </Component>
  )
}
