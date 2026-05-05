/**
 * QuizAnswerOption — Selectable quiz answer card with radio button
 * (Figma node 1904-7276, 2 variants: Unchecked / Checked).
 *
 * 1062px-wide rounded card with a 1px black stroke (drawn inside via
 * `ring-1 ring-inset`), 20px padding, 20px gap. Composes the canonical
 * `RadioButton` (size="big" → 20px) + a 14px DemiBold label. Selected
 * state swaps the white background for a soft 176° pistache → pastel
 * vertical gradient (Gradient 2).
 *
 * Clicking anywhere on the card toggles selection — the whole card is
 * the click target, with the radio reflecting state.
 *
 * Props:
 *   label      string                answer text
 *   checked    boolean               controlled selected state
 *   onChange   function(checked)     fired on click / radio change
 *   name       string                radio group name (use the same
 *                                    value across sibling options for
 *                                    semantic grouping)
 *   value      string                radio value (defaults to label)
 *   width      number                default 1062
 *   className  string
 */

import RadioButton from './RadioButton'

export default function QuizAnswerOption({
  label = '',
  checked = false,
  onChange,
  name,
  value,
  width = 1062,
  className = '',
}) {
  const handleToggle = () => onChange?.(!checked)

  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={handleToggle}
      className={`flex items-center gap-[20px] p-[20px] rounded-[5px] ring-1 ring-inset ring-black text-left transition-colors cursor-pointer ${className}`}
      style={{
        width,
        background: checked
          ? 'linear-gradient(176.77deg, #C2F4C4 0%, #E4EFEA 100%)'
          : '#FFFFFF',
      }}
    >
      {/* Use the canonical RadioButton — clicks bubble up to the parent
          button so we don't need a separate change handler here. */}
      <span className="pointer-events-none">
        <RadioButton
          checked={checked}
          size="big"
          name={name}
          value={value ?? label}
          ariaLabel={label}
        />
      </span>

      <p className="flex-1 text-sm-strong font-demibold text-black leading-[18px]">
        {label}
      </p>
    </button>
  )
}
