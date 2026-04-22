/**
 * SearchLearningBlock — Search header with autocomplete suggestions
 *
 * Figma node 16043-25955. 410px `SearchInput` paired with an outlined
 * ocean "Search" CTA button, with an optional autocomplete dropdown
 * that reveals matching suggestions below the field. Covers the four
 * Figma variants — Default (empty), start typing (focused, empty),
 * Typing (partial query + suggestions), Applied (selected term with
 * clear button) — via the component's `value` + `suggestions` props.
 *
 * When to use
 *   Header search on learning / content discovery pages where the
 *   user types a keyword, sees live suggestions, and commits via
 *   Enter or the "Search" CTA.
 *
 * Props
 *   value          string     — controlled input value
 *   onChange       function   — `(nextValue: string) => void`
 *   onSearch       function   — `(value: string) => void` — fires on
 *                                CTA click or Enter keypress
 *   onClear        function   — fires when the input's X is clicked
 *                                (SearchInput pattern)
 *   placeholder    string     — default: "Search"
 *   suggestions    string[]   — optional autocomplete suggestions.
 *                                Omit / empty array to hide the panel.
 *   onSuggestionClick function — `(suggestion: string) => void`
 *   ctaLabel       string     — CTA button label. Default: "Search"
 *   width          number|string — search field width. Default: 410 (px)
 *   className      string
 *
 * Usage
 *   const [q, setQ] = useState('')
 *   const [committed, setCommitted] = useState(false)
 *   const suggestions = q && !committed ? allSuggestions.filter(s => s.toLowerCase().includes(q.toLowerCase())) : []
 *
 *   <SearchLearningBlock
 *     value={q}
 *     onChange={setQ}
 *     onClear={() => { setQ(''); setCommitted(false) }}
 *     onSearch={(v) => runSearch(v)}
 *     suggestions={suggestions}
 *     onSuggestionClick={(s) => { setQ(s); setCommitted(true) }}
 *   />
 */

import SearchInput from './SearchInput'
import Button from './Button'

export default function SearchLearningBlock({
  value = '',
  onChange,
  onSearch,
  onClear,
  placeholder = 'Search',
  suggestions = [],
  onSuggestionClick,
  ctaLabel = 'Search',
  width = 410,
  className = '',
}) {
  const widthStyle = typeof width === 'number' ? `${width}px` : width
  const showSuggestions = Array.isArray(suggestions) && suggestions.length > 0

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onSearch?.(value)
    }
  }

  return (
    <div
      className={[
        'inline-flex flex-col gap-[4px] items-start',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Field + CTA row */}
      <div className="flex items-center gap-[24px]">
        {/* Figma field is 410px wide — override SearchInput's default
            width via inline style. Keydown on the wrapper catches
            Enter from the nested input. */}
        <div style={{ width: widthStyle }} onKeyDown={handleKeyDown}>
          <SearchInput
            value={value}
            onChange={onChange}
            onClear={onClear}
            placeholder={placeholder}
            className="!w-full"
          />
        </div>

        <Button
          variant="secondary"
          alt
          onClick={() => onSearch?.(value)}
        >
          {ctaLabel}
        </Button>
      </div>

      {/* Autocomplete suggestions — matches Figma Drop 1 shadow and
          410px column width; anchored under the field via the 4px
          column gap of the parent. */}
      {showSuggestions && (
        <div
          style={{ width: widthStyle }}
          className="bg-white rounded-[5px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] p-[24px] flex flex-col items-start"
          role="listbox"
        >
          {suggestions.map((s, i) => (
            <button
              key={`${s}-${i}`}
              type="button"
              role="option"
              onClick={() => onSuggestionClick?.(s)}
              className="w-full flex items-center px-[20px] py-[12px] rounded-[10px] bg-white hover:bg-frost transition-colors text-left"
            >
              <span className="text-sm-strong font-demibold text-black leading-[18px]">
                {s}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
