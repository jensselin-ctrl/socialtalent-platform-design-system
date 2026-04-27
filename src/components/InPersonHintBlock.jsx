/**
 * InPersonHintBlock — In-person interview hint pill
 * (Figma node 16341-58391 / 16341-58415 / 16341-58491 etc., the
 * content pill used inside `InPersonInterviewBlock` body content).
 *
 * 487px (or `flex-1` inside a 998px row) pill with a leading 20px
 * icon, a DemiBold title row, and a body of either a single
 * description paragraph OR a bulleted list. Two tones map to the
 * two surfaces seen across the in-person interview body:
 *
 *   - `tone="pear"`  — primary content (Welcome candidate, Question)
 *   - `tone="frost"` — supporting content (Follow-up questions, Next
 *                      steps)
 *
 * The title row supports an optional `number` prefix that renders as
 * "{N}. {title}" — used for numbered questions across Screening,
 * Hiring criteria and Close out. Omit the number for follow-up /
 * next-steps style pills which carry no number.
 *
 * Body shape:
 *   - Pass `description` for a single 12px Regular paragraph.
 *   - Pass `bullets` (array of strings) for a 12px Regular bulleted
 *     list (used for Follow-up questions / Next steps).
 *
 * Atomic composition: pure layout primitive — caller supplies the
 * icon (typically `FaceHappyIcon` for the introduction's "Welcome
 * candidate", `ReflectionIcon` for question pills, `MoreQuestionsIcon`
 * for follow-up pills) and the strings. No icon assumptions baked in.
 */

export default function InPersonHintBlock({
  tone = 'pear',
  icon,
  number,
  title = '',
  description = '',
  bullets,
  width = 487,
  fluid = false,
  className = '',
}) {
  const bgClass = tone === 'frost' ? 'bg-frost' : 'bg-pear'
  const sizing = fluid ? 'flex-1 min-w-0' : ''
  const widthStyle = fluid ? undefined : { width }

  // Title row sits centred when there's a single line label (frost
  // follow-up / next-steps), top-aligned when paired with a heavier
  // numbered title (matches Figma items-start vs items-center split).
  const titleAlign = bullets && bullets.length > 0 ? 'items-center' : 'items-start'

  return (
    <div
      style={widthStyle}
      className={`${bgClass} rounded-[5px] px-[24px] py-[16px] flex flex-col gap-[6px] items-start ${sizing} ${className}`}
    >
      <div className={`flex gap-[8px] ${titleAlign}`}>
        <span className="inline-flex shrink-0 size-[20px] text-black">{icon}</span>
        <p className="text-sm-strong font-demibold leading-[18px] text-black">
          {number != null ? `${number}. ${title}` : title}
        </p>
      </div>
      {bullets && bullets.length > 0 ? (
        <ul className="list-disc text-xs font-regular leading-[14px] text-black w-full ps-[18px]">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      ) : (
        description && (
          <p className="text-xs font-regular leading-[14px] text-black w-full">
            {description}
          </p>
        )
      )}
    </div>
  )
}
