/**
 * OnboardingChoice — Selectable choice card for onboarding / survey flows
 *
 * A bordered card with a radio button + label. When unchecked it shows
 * a pear hover state. When checked the border turns emerald. If options
 * are provided they expand below the label once the card is checked.
 *
 * Props:
 *   label           string                        — main choice label
 *   description     string                        — optional description below label
 *   checked         boolean                       — selected state              default: false
 *   onChange        function                      — called when card/radio clicked
 *   size            'normal' | 'small'            — normal: 24px py, demibold; small: 16px py, medium
 *   options         { label, description? }[]     — sub-option items (shown when checked)
 *   optionsLabel    string                        — heading above sub-options    default: 'Please select your choice'
 *   selectedOption  number | null                 — index of selected sub-option
 *   onOptionChange  function(index)               — called when sub-option clicked
 *   className       string
 *
 * Border logic:
 *   checked                  → border-emerald
 *   unchecked + description  → border-black
 *   unchecked, no desc       → border-black-75
 *
 * Hover: hover:bg-pear via CSS, only applied when unchecked.
 */

import RadioButton from './RadioButton'

export default function OnboardingChoice({
  label = '',
  description = '',
  checked = false,
  onChange,
  size = 'normal',
  options = [],
  optionsLabel = 'Please select your choice',
  selectedOption = null,
  onOptionChange,
  className = '',
}) {
  const isSmall = size === 'small'
  const hasSubOptions = checked && options.length > 0

  const borderColor = checked
    ? 'border-emerald'
    : description
    ? 'border-black'
    : 'border-black-75'

  const py         = isSmall ? 'py-[16px]' : 'py-[24px]'
  const rowGap     = isSmall ? 'gap-[8px]'  : 'gap-[10px]'
  const labelWeight = isSmall ? 'font-medium' : 'font-demibold'

  return (
    <div
      className={`
        border ${borderColor} rounded-[5px] px-[20px] ${py}
        flex flex-col gap-[12px] transition-colors
        ${!checked ? 'hover:bg-pear cursor-pointer' : ''}
        ${className}
      `}
      onClick={!checked ? onChange : undefined}
    >
      {/* ── Main choice ─────────────────────────────────────────────── */}
      <div className="flex flex-col gap-[6px]">
        <div className={`flex items-center ${rowGap}`}>
          <RadioButton
            checked={checked}
            onChange={onChange}
            size="small"
            className="shrink-0"
          />
          <span className={`text-accent ${labelWeight} text-black leading-[20px]`}>
            {label}
          </span>
        </div>

        {description && (
          <p className="text-xs font-regular text-black leading-[14px] pl-[26px]">
            {description}
          </p>
        )}
      </div>

      {/* ── Sub-options (visible when checked + options provided) ────── */}
      {hasSubOptions && (
        <div className="flex flex-col gap-[16px]">
          <p className="text-sm font-demibold text-black leading-[18px] pl-[26px]">
            {optionsLabel}
          </p>

          {options.map((opt, i) => (
            <div
              key={i}
              className="flex flex-col gap-[6px] cursor-pointer"
              onClick={(e) => { e.stopPropagation(); onOptionChange?.(i) }}
            >
              <div className="flex items-center gap-[10px]">
                <RadioButton
                  checked={selectedOption === i}
                  onChange={() => onOptionChange?.(i)}
                  size="small"
                  className="shrink-0"
                />
                <span className="text-sm font-regular text-black leading-[18px]">
                  {opt.label}
                </span>
              </div>

              {opt.description && (
                <p className="text-xs font-regular text-black-75 leading-[14px] pl-[26px]">
                  {opt.description}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
