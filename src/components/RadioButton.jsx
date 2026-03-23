/**
 * RadioButton — Small form control
 *
 * Props:
 *   checked     boolean  — controlled checked state         default: false
 *   size        string   — 'small' (16px) | 'big' (20px)   default: 'small'
 *   disabled    boolean                                     default: false
 *   onChange    function — (e) => void
 *   name        string   — radio group name
 *   value       string   — radio value
 *   label       string   — optional visible label
 *   ariaLabel   string   — required if no label (WCAG 4.1.2)
 *   id          string   — ties label to input
 *   className   string
 *
 * States:
 *   unselected → white bg, black border ring; hover → emerald border
 *   selected   → emerald border ring + emerald center dot
 *   disabled   → opacity-40, pointer-events-none
 */

export default function RadioButton({
  checked = false,
  size = 'small',
  disabled = false,
  onChange,
  name,
  value,
  label,
  ariaLabel,
  id,
  className = '',
}) {
  const isBig = size === 'big'

  const ringClass = [
    'inline-flex items-center justify-center shrink-0 rounded-full bg-white',
    'border border-solid transition-colors',
    isBig ? 'w-5 h-5' : 'w-4 h-4',
    checked
      ? 'border-emerald'
      : 'border-black group-hover:border-emerald',
    'peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-black',
  ].join(' ')

  // Inner dot is 75% of outer (inset 12.5% each side per Figma)
  const dotClass = [
    'rounded-full bg-emerald transition-colors',
    isBig ? 'w-[15px] h-[15px]' : 'w-3 h-3',
  ].join(' ')

  return (
    <label
      className={[
        'group inline-flex items-center gap-2',
        disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="relative inline-flex">
        <input
          type="radio"
          id={id}
          name={name}
          value={value}
          checked={checked}
          onChange={onChange ?? (() => {})}
          disabled={disabled}
          aria-label={!label ? ariaLabel : undefined}
          className="sr-only peer"
        />
        <span className={ringClass} aria-hidden="true">
          {checked && <span className={dotClass} />}
        </span>
      </span>
      {label && (
        <span className="text-body font-regular text-black select-none">
          {label}
        </span>
      )}
    </label>
  )
}
