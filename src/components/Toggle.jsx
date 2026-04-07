/**
 * Toggle — On/Off or Yes/No toggle switch
 *
 * Props:
 *   checked   boolean  — controlled on/off state              default: false
 *   variant   string   — 'onoff' | 'yesno'                    default: 'onoff'
 *   disabled  boolean                                          default: false
 *   onChange  function — (checked: boolean) => void
 *   className string
 */

export default function Toggle({ checked = false, variant = 'onoff', disabled = false, onChange, className = '' }) {
  const onLabel  = variant === 'yesno' ? 'Yes' : 'On'
  const offLabel = variant === 'yesno' ? 'No'  : 'Off'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`flex items-center gap-[7px] ${disabled ? 'opacity-40 pointer-events-none' : ''} ${className}`}
    >
      {/* Track — always pastel, thumb colour/position changes */}
      <div className="relative w-[33px] h-[16px] rounded-full bg-pastel">
        {/* Thumb */}
        <div className={`absolute top-[1px] size-[14px] rounded-full transition-all ${checked ? 'left-[18px] bg-emerald' : 'left-[1px] bg-stop'}`} />
      </div>
      {/* Label */}
      <span className="text-xs-strong font-demibold text-black w-[22px] text-right leading-[14px]">
        {checked ? onLabel : offLabel}
      </span>
    </button>
  )
}
