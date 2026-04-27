/**
 * CoPilotContentBlock — Interview-assistant content pill
 * (Figma node 12586-8121 family).
 *
 * 295px rounded pill used inside `CoPilotSection` to show questions,
 * follow-up prompts, instructions, etc. Two visual variants:
 *
 *   - `tone="pear"`  — `bg-pear` (#E2FFDC) used for primary content
 *                       (instruction step / main question / hire prompt /
 *                        next-step). Numbered ordered list with 12px
 *                        DemiBold body.
 *   - `tone="frost"` — `bg-frost` (#EBF5EB) used for follow-up bullets
 *                       below a primary question. Bulleted list with
 *                       12px Regular body.
 *
 * Layout: `flex gap-[8px] items-start justify-center`, `px-[12px]
 * py-[16px]` for pear primary blocks, `p-[12px]` for frost follow-ups
 * (matches Figma's tighter padding on the smaller bullet rows). A 20px
 * leading icon slot — pass any icon node (typically `ReflectionIcon`,
 * `FaceHappyIcon`, etc.). The list-numbering for pear blocks is driven
 * by the `start` prop so consumers can keep numbering continuous across
 * multiple blocks (1, 2, 3 …).
 *
 * Atomic composition: pure layout primitive — the consumer supplies
 * the icon and the list items.
 */

export default function CoPilotContentBlock({
  tone = 'pear',
  icon,
  items = [],
  start = 1,
  width = 295,
  darkMode = false,
  className = '',
}) {
  const isPear = tone === 'pear'
  // Dark-mode palette (Figma frame 16974-36980): the pear primary
  // tile becomes forest (#124035) and the frost follow-up tile becomes
  // ocean (#02271F). Text flips to white. Same icon, same padding /
  // typography — only the colours change.
  let bg
  if (darkMode) {
    bg = isPear ? 'bg-forest' : 'bg-ocean'
  } else {
    bg = isPear ? 'bg-pear' : 'bg-frost'
  }
  const text = darkMode ? 'text-white' : 'text-black'
  const padding = isPear ? 'px-[12px] py-[16px]' : 'p-[12px]'

  return (
    <div
      className={`${bg} ${padding} rounded-[5px] flex gap-[8px] items-start justify-center ${className}`}
      style={{ width }}
    >
      {icon && <div className={`size-[20px] shrink-0 ${text}`}>{icon}</div>}
      <div className="flex-1 min-w-0">
        {isPear ? (
          <ol
            className={`list-decimal text-xs font-demibold leading-[14px] ${text}`}
            start={start}
          >
            {items.map((item, i) => (
              <li key={i} className="ms-[18px]">
                <span className="leading-[14px]">{item}</span>
              </li>
            ))}
          </ol>
        ) : (
          <ul className={`list-disc text-xs font-regular leading-[14px] ${text}`}>
            {items.map((item, i) => (
              <li
                key={i}
                className={`ms-[18px] ${i < items.length - 1 ? 'mb-0' : ''}`}
              >
                <span className="leading-[14px]">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
