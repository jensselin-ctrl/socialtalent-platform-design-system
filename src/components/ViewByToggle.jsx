/**
 * ViewByToggle — Two-option "View by" segmented toggle
 *
 * Figma node 16632-17501. A 14px DemiBold "View by" label followed
 * by a frost-filled pill containing two equally-sized CTAs — the
 * currently selected option gets a lime (#97F881) background, the
 * other stays transparent. Used to flip a chart or table between
 * two grouping axes (Roles / Frequency, Learn / Hire, etc.).
 *
 * Controlled component — the parent owns `value` and `onChange`.
 * The Figma "variants" (Roles/frequency, Frequency/Roles, Learn/Hire,
 * Hire/learn) are just different `options` pairs combined with which
 * side is selected, so a single flexible component covers them all.
 *
 * Props
 *   label     string                — left-hand prefix label.
 *                                      default: "View by"
 *   options   [string, string]      — the two option labels.
 *                                      default: ["Roles", "Frequency"]
 *   value     string                — currently selected option;
 *                                      must match one of `options`.
 *                                      Falls back to `options[0]`.
 *   onChange  function              — `(nextValue: string) => void`
 *   className string
 *
 * Usage
 *   const [view, setView] = useState('Roles')
 *   <ViewByToggle
 *     options={['Roles', 'Frequency']}
 *     value={view}
 *     onChange={setView}
 *   />
 *
 *   <ViewByToggle options={['Learn', 'Hire']} value={view} onChange={setView} />
 */

export default function ViewByToggle({
  label = 'View by',
  options = ['Roles', 'Frequency'],
  value,
  onChange,
  className = '',
}) {
  const selected = options.includes(value) ? value : options[0]

  return (
    <div
      className={[
        'inline-flex items-center gap-[16px]',
        className,
      ].filter(Boolean).join(' ')}
      role="group"
      aria-label={label}
    >
      <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
        {label}
      </span>

      {/* Track — frost pill with 2px inner padding; each option
          button is 92px wide so both CTAs are identical regardless
          of label length. */}
      <div className="inline-flex items-center bg-frost p-[2px] rounded-[4px]">
        {options.map((opt) => {
          const isActive = opt === selected
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange?.(opt)}
              aria-pressed={isActive}
              className={[
                'w-[92px] px-[16px] py-[8px] rounded-[4px]',
                'text-xs-strong font-demibold text-black leading-[14px]',
                'transition-colors',
                isActive ? 'bg-lime' : 'bg-transparent hover:bg-pastel',
              ].join(' ')}
            >
              {opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}
