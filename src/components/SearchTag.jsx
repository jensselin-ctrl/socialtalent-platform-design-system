/**
 * SearchTag — Applied search term pill with a remove button
 *
 * Props:
 *   label       string   — the search term text
 *   onRemove    function — called when the × button is clicked
 *   className   string
 */

import { FailFilledIcon } from '../Icons'

export default function SearchTag({ label = '', onRemove, className = '' }) {
  return (
    <div
      className={[
        'inline-flex items-center gap-[10px]',
        'bg-pear border border-pear rounded-[12.5px]',
        'px-4 py-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="text-xs-strong font-demibold text-black whitespace-nowrap">
        {label}
      </span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="shrink-0 transition-opacity hover:opacity-70"
      >
        <FailFilledIcon size={16} />
      </button>
    </div>
  )
}
