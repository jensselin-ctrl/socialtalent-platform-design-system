/**
 * DropdownList — Dropdown panel with titled columns of checklist items
 *
 * A white panel with black border + soft shadow. Each column is a titled group
 * of checkbox or radio options. Typically rendered below a `Dropdown` trigger.
 *
 * Props:
 *   columns   { title: string, options: string[] }[] — columns to render   default: single column
 *   type      'checkbox' | 'radio' — control type                          default: 'checkbox'
 *   value     string[] | string    — checkbox: array of selected options;
 *                                    radio: single selected option
 *   onChange  function  — checkbox: (nextValues: string[]) => void
 *                          radio:    (nextValue: string) => void
 *   className string
 */

import CheckItem from './CheckItem'

export default function DropdownList({
  columns = [],
  type = 'checkbox',
  value,
  onChange,
  className = '',
}) {
  const isRadio = type === 'radio'
  const selectedSet = isRadio ? new Set([value]) : new Set(value || [])

  function toggle(option) {
    if (isRadio) {
      onChange?.(option)
      return
    }
    const next = new Set(value || [])
    if (next.has(option)) next.delete(option)
    else next.add(option)
    onChange?.([...next])
  }

  return (
    <div
      className={[
        'flex w-fit items-start gap-6',
        'bg-white border border-black rounded-[4px] p-6',
        'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {columns.map((col, colIdx) => (
        <div key={colIdx} className="flex flex-col gap-4 items-start">
          <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
            {col.title}
          </p>
          {col.options.map(option => (
            <div key={option} className="w-[254px]">
              <CheckItem
                type={type}
                label={option}
                name={isRadio ? 'dropdown-list-radio' : undefined}
                value={option}
                checked={selectedSet.has(option)}
                onChange={() => toggle(option)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
