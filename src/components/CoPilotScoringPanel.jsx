/**
 * CoPilotScoringPanel — Interview-assistant 6-smiley scoring row
 * (Figma node 12688-10332 / 12688-10347 "ScoringBlock").
 *
 * 295px row of six small (32px) outlined `NpsSmileyButton` instances
 * spaced via `justify-between` — the inline scoring control inside
 * `CoPilotSection` for Criteria / First round bodies. Single-select:
 * the parent picks a `value` from the canonical state set, the chosen
 * smiley flips to its filled (selected) appearance.
 *
 * Hover tooltips (Figma "hover" variants — Non existing / Poor / Fair
 * / Good / Great / Excellent): each smiley surfaces a small ocean
 * `Tooltip` above on hover or keyboard focus. Tooltip caret alignment
 * follows the smiley's column position so edge bubbles don't clip:
 *   - leftmost (nonExisting) → align="Left"
 *   - rightmost (happy)      → align="Right"
 *   - all others             → align="Center"
 *
 * Atomic composition: reuses `NpsSmileyButton` size `"small"` and
 * `Tooltip` size `"Small"`. No new SVG assets.
 *
 * Differs from `ScoringRubric` in two ways: no description text under
 * each smiley, and a fixed 295px row width (not the 998px rubric row).
 */

import NpsSmileyButton from './NpsSmileyButton'
import Tooltip from './Tooltip'

const ENTRIES = [
  { state: 'nonExisting', label: 'None existing', align: 'Left' },
  { state: 'sad', label: 'Poor', align: 'Center' },
  { state: 'somewhatSad', label: 'Fair', align: 'Center' },
  { state: 'neutral', label: 'Good', align: 'Center' },
  { state: 'somewhatHappy', label: 'Great', align: 'Center' },
  { state: 'happy', label: 'Excellent', align: 'Right' },
]

export default function CoPilotScoringPanel({
  value,
  onChange,
  width = 295,
  darkMode = false,
  className = '',
}) {
  return (
    <div
      className={`flex items-center justify-between ${className}`}
      style={{ width }}
      role="radiogroup"
      aria-label="Score this answer"
    >
      {ENTRIES.map(({ state, label, align }) => {
        // Keep the caret tip lined up with the smiley's centre on edge
        // tooltips. The bubble itself can extend left or right; only
        // the caret position changes via the existing Tooltip `align`
        // prop. Bubble horizontal anchor follows the same logic so the
        // caret tip lands on the smiley centre regardless of side.
        const tipAnchor =
          align === 'Left'
            ? 'left-0'
            : align === 'Right'
              ? 'right-0'
              : 'left-1/2 -translate-x-1/2'

        return (
          <div key={state} className="relative inline-flex group focus-within:[&_.score-tip]:opacity-100">
            <NpsSmileyButton
              state={state}
              size="small"
              darkMode={darkMode}
              selected={value === state}
              onClick={() => onChange?.(state)}
            />
            <div
              className={`score-tip pointer-events-none absolute bottom-[calc(100%-6px)] ${tipAnchor} opacity-0 group-hover:opacity-100 transition-opacity`}
            >
              <Tooltip text={label} size="Small" align={align} darkMode={darkMode} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
