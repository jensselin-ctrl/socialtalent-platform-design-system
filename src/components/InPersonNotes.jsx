/**
 * InPersonNotes — In-person interview notes textarea
 * (Figma node 16341-61476 / repeated across every body type).
 *
 * Bordered white textarea with a 60px minimum height, placeholder
 * "Notes can be entered now or after the interview." Width is the
 * caller's responsibility — Overall feedback / Introduction stretch
 * the notes to the full inner column (998px), Screening / Hiring
 * criteria render them at 487px alongside the hint pills.
 *
 * Inlined here (rather than reusing `TextInput type="textarea"`)
 * because:
 *   - `TextInput` is fixed at `w-[628px]` and pairs the textarea
 *     with a 16px Medium label/hint slot we don't need.
 *   - The Figma spec is a 14px Regular bare textarea — a
 *     full-fledged form control would be over-spec.
 *
 * Controlled or uncontrolled — pass `value` + `onChange` for
 * controlled, or omit and let the component manage its own state.
 */

import { useState } from 'react'

export default function InPersonNotes({
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Notes can be entered now or after the interview.',
  width = '100%',
  minHeight = 60,
  className = '',
  ...rest
}) {
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const v = isControlled ? value : internal

  const handleChange = (e) => {
    if (!isControlled) setInternal(e.target.value)
    onChange?.(e.target.value)
  }

  return (
    <textarea
      value={v}
      onChange={handleChange}
      placeholder={placeholder}
      style={{ width, minHeight }}
      className={
        'bg-white border border-black rounded-[8px] px-[12px] py-[8px] ' +
        'text-sm font-regular leading-[18px] text-black ' +
        'placeholder:text-black-50 placeholder:font-regular ' +
        'shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] ' +
        'resize-y outline-none focus:border-emerald ' +
        className
      }
      {...rest}
    />
  )
}
