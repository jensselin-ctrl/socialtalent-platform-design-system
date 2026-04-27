/**
 * CoPilotSection — Interview-assistant section card
 * (Figma frame 12586-8121 "Co pilot sections", 7 types × 4 states ×
 * Panel Yes/No).
 *
 * 327px white card with a 1px black border that wraps every section
 * of the in-call AI assistant: Introduction, Screening / Checklist
 * Questions, First round questions, Hiring criteria 1 / 2, Close out,
 * Overall feedback. The card has just two visual modes — collapsed
 * (header-only, 52px tall) and expanded (header + slot body).
 *
 * Body content is fully slot-based. Consumers compose the four
 * primitives that ship alongside this shell:
 *
 *   - `CoPilotContentBlock` (pear question / frost follow-up pill)
 *   - `CoPilotScoringPanel` (6-smiley scoring row)
 *   - `ConsentBlock`        (recording-consent card, intro section)
 *   - `TextInput type="textarea"` for the notes field
 *
 * — and pass them as children. This keeps the 7 section types and 4
 * states (Default / Note start / Note / Completed) reachable through
 * composition rather than a sprawling variant enum.
 *
 * Header anatomy:
 *   - Title block — `text-sm-strong font-demibold` 14/18, fixed 200px
 *     column. When `subtitle` is set (Panel = Yes — assignee name)
 *     it stacks 12px Regular text 4px below the title.
 *     `Closet overall` collapses the title column to 148px (used for
 *     the "Overall feedback" closed pill).
 *   - Right cluster — gap-[24px] holding (a) optional 20px green
 *     `ChecklistCircleIcon` when `completed && collapsed` (Figma's
 *     "Closed, completed" state), (b) duration string ("5 min" /
 *     "10 min" / "After interview"), (c) chevron toggle. Chevron
 *     direction follows the collapsed state — down when closed, up
 *     when open — at 20px to match Figma's inset-[28.33%_13.33%]
 *     visible glyph (~9px arrow inside the 20px tap target).
 *
 * Card padding & gap:
 *   - Collapsed → no inner gap (`gap-0`); the card is a single
 *     header row in a 52px frame.
 *   - Expanded  → `gap-[16px]` between header and body, with the
 *     body itself a `flex-col gap-[20px] items-end w-full` so multi-
 *     part bodies (instruction + consent + notes) breathe at the
 *     Figma cadence.
 *
 * Controlled or uncontrolled:
 *   - Pass `collapsed` + `onToggle` to manage state externally.
 *   - Pass `defaultCollapsed` for uncontrolled local state.
 */

import { useState } from 'react'
import {
  ChecklistCircleIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

export default function CoPilotSection({
  title = 'Section title',
  subtitle,
  duration = '5 min',
  titleWidth,
  collapsed,
  defaultCollapsed = false,
  onToggle,
  completed = false,
  width = 327,
  darkMode = false,
  children,
  className = '',
}) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed)
  const isCollapsed = collapsed !== undefined ? collapsed : internalCollapsed
  const handleToggle = () => {
    if (onToggle) onToggle(!isCollapsed)
    if (collapsed === undefined) setInternalCollapsed((v) => !v)
  }

  // Figma's Closed-overall variant uses a narrower title column (148px
  // vs the standard 200px). Consumers can override per instance via
  // `titleWidth`; otherwise it defaults to 200px.
  const titleColWidth = titleWidth ?? 200

  // Dark-mode swap (Figma frame 16974-36980 "Co pilot sections
  // Darkmode"): card surface goes transparent (sits on whatever the
  // host conferencing chrome provides), border drops from black to
  // black-25, and every text element flips to white. Body slot
  // contents (CoPilotContentBlock / CoPilotScoringPanel / ConsentBlock
  // / notes textarea) handle their own dark variants — this shell
  // only retints the chrome.
  const surfaceClass = darkMode
    ? 'bg-transparent border-black-25'
    : 'bg-white border-black'
  const textClass = darkMode ? 'text-white' : 'text-black'

  return (
    <div
      className={`border rounded-[4px] p-[16px] flex flex-col items-start ${surfaceClass} ${isCollapsed ? 'gap-0' : 'gap-[16px]'} ${className}`}
      style={{ width }}
    >
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div
          className={`flex flex-col gap-[4px] items-start ${textClass}`}
          style={{ width: titleColWidth }}
        >
          <p className="text-sm-strong font-demibold leading-[18px] w-full">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs font-regular leading-[14px] w-full">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex gap-[24px] items-center shrink-0">
          {completed && isCollapsed && (
            <ChecklistCircleIcon
              size={20}
              className="[&_circle]:fill-emerald [&_path:last-child]:fill-white"
            />
          )}
          {duration && (
            <p className={`text-xs font-regular leading-[14px] whitespace-nowrap ${textClass}`}>
              {duration}
            </p>
          )}
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isCollapsed ? 'Expand section' : 'Collapse section'}
            aria-expanded={!isCollapsed}
            className={`size-[20px] inline-flex items-center justify-center ${textClass}`}
          >
            {isCollapsed ? (
              <DropdownArrowDownIcon size={20} />
            ) : (
              <DropdownArrowUpIcon size={20} />
            )}
          </button>
        </div>
      </div>

      {/* Body slot */}
      {!isCollapsed && children && (
        <div className="flex flex-col gap-[20px] items-end w-full">
          {children}
        </div>
      )}
    </div>
  )
}
