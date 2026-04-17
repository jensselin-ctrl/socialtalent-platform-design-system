/**
 * DateInput — Date input field with calendar icon
 *
 * A bordered input field for date entry in DD.MM.YYYY format.
 * Shows a calendar icon on the right. Supports label, hint text,
 * error, and disabled states.
 *
 * Props:
 *   value         string    — controlled date string (e.g. '12.12.2022')
 *   onChange      function  — (nextValue: string) => void
 *   placeholder   string    — placeholder text                    default: '__.__.____'
 *   label         string    — optional label above the field
 *   hint          string    — optional hint text below the field
 *   error         boolean   — error state: red border, hint turns red
 *   disabled      boolean   — disabled state (grey bg, no icon)
 *   onCalendarClick function — called when calendar icon is clicked
 *   className     string
 */

import { CalenderIcon } from '../Icons'

export default function DateInput({
  value = '',
  onChange,
  placeholder = '__.__.____',
  label = '',
  hint = '',
  error = false,
  disabled = false,
  onCalendarClick,
  className = '',
}) {
  const hasValue = value.length > 0

  return (
    <div className={['flex flex-col gap-1 w-[320px]', className].filter(Boolean).join(' ')}>
      {label && (
        <p className="text-sm font-medium text-black leading-[20px]">{label}</p>
      )}

      <div
        className={[
          'flex h-[40px] items-center px-3 py-[10px]',
          'rounded-[4px] shadow-[0_1px_2px_0_rgba(16,24,40,0.05)]',
          disabled
            ? 'bg-black-5 border border-black-5'
            : error
              ? 'bg-white border border-stop gap-2'
              : 'bg-white border border-black gap-2',
        ].join(' ')}
      >
        <input
          type="text"
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={[
            'flex-1 min-w-0 bg-transparent outline-none border-none p-0',
            'text-sm-strong font-demibold leading-[18px]',
            'caret-black',
            disabled && hasValue ? 'text-black-50'
              : disabled ? 'text-black-50'
              : error && hasValue ? 'text-black-75'
              : error ? 'placeholder:text-black-25'
              : hasValue ? 'text-black'
              : '',
            !error && !disabled ? 'placeholder:text-black-50 placeholder:font-demibold' : '',
            error ? 'placeholder:text-black-25 placeholder:font-demibold' : '',
            disabled ? 'cursor-not-allowed placeholder:text-black-50 placeholder:font-demibold' : '',
          ].filter(Boolean).join(' ')}
        />

        {!disabled && (
          <button
            type="button"
            onClick={onCalendarClick}
            aria-label="Open calendar"
            className="shrink-0"
          >
            <CalenderIcon size={20} className={error && !hasValue ? 'text-stop' : 'text-black'} />
          </button>
        )}
      </div>

      {hint && (
        <p className={`text-xs font-regular leading-[14px] ${error ? 'text-stop' : 'text-black-75'}`}>
          {hint}
        </p>
      )}
    </div>
  )
}
