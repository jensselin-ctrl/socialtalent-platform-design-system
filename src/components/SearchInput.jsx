/**
 * SearchInput — Search text input with icon and clear button
 *
 * A bordered input field with a search icon prefix. When the input has a
 * value, an X button appears to clear it. The placeholder shows "Search"
 * in grey demibold text.
 *
 * States (driven by focus + value):
 *   - Default:      Search icon + "Search" placeholder (grey)
 *   - Focused:      Search icon + blinking cursor
 *   - Typing:       Search icon + typed text (black demibold) + cursor
 *   - Has value:    Search icon + text + X clear button
 *
 * Props:
 *   value       string    — controlled input value
 *   onChange     function  — (nextValue: string) => void
 *   onClear      function  — called when clear button is clicked (also clears value)
 *   placeholder  string    — placeholder text                     default: 'Search'
 *   className    string
 */

import { useRef } from 'react'
import { SearchIcon, XIcon } from '../Icons'

export default function SearchInput({
  value = '',
  onChange,
  onClear,
  placeholder = 'Search',
  className = '',
}) {
  const inputRef = useRef(null)
  const hasValue = value.length > 0

  function handleClear() {
    onChange?.('')
    onClear?.()
    inputRef.current?.focus()
  }

  return (
    <div
      className={[
        // Figma node 5706-6628: fixed 42px tall row (26px inner row + 8px
        // vertical padding top & bottom = 42), matching TextInput single-
        // line height so Search and Text fields line up.
        'relative inline-flex items-center gap-[10px] h-[42px]',
        'bg-white border border-black rounded-[5px]',
        'pl-4 pr-[42px] py-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      <SearchIcon size={16} className="shrink-0 text-black" />

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange?.(e.target.value)}
        placeholder={placeholder}
        className={[
          'w-full bg-transparent outline-none border-none p-0',
          'text-sm-strong font-demibold text-black leading-[18px]',
          'placeholder:text-black-75 placeholder:font-demibold',
          'caret-black',
        ].join(' ')}
      />

      {hasValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-4 top-1/2 -translate-y-1/2"
        >
          <XIcon size={16} className="text-black" />
        </button>
      )}
    </div>
  )
}
