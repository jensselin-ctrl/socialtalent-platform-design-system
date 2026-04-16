/**
 * DropdownList — Dropdown panel with titled columns of checklist items
 *
 * A white panel with black border + soft shadow. Each column is a titled group
 * of checkbox or radio options. Typically rendered below a `Dropdown` trigger.
 *
 * Layout rules:
 *   - Max height: 386px
 *   - Content extends from 1 column up to 4 columns max
 *   - Scroll only applies after 4 columns are reached and content still overflows
 *
 * Scrollbar: 4px from the border stroke on the right side.
 *
 * Props:
 *   columns   { title: string, options: string[] }[] — columns to render (max 4 shown)
 *   type      'checkbox' | 'radio' — control type                          default: 'checkbox'
 *   value     string[] | string    — checkbox: array of selected options;
 *                                    radio: single selected option
 *   onChange  function  — checkbox: (nextValues: string[]) => void
 *                          radio:    (nextValue: string) => void
 *   className string
 */

import { useRef, useState, useCallback, useEffect } from 'react'
import CheckItem from './CheckItem'
import Scrollbar from './Scrollbar'

const MAX_COLUMNS = 4

export default function DropdownList({
  columns = [],
  type = 'checkbox',
  value,
  onChange,
  className = '',
}) {
  const isRadio = type === 'radio'
  const selectedSet = isRadio ? new Set([value]) : new Set(value || [])
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

  // Cap at 4 columns — scroll only when 4 columns still overflow
  const visibleColumns = columns.slice(0, MAX_COLUMNS)

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const hasOverflow = el.scrollHeight > el.clientHeight
    setOverflows(hasOverflow)
    if (hasOverflow) {
      const progress = el.scrollTop / (el.scrollHeight - el.clientHeight)
      const thumbRatio = el.clientHeight / el.scrollHeight
      setScrollState({ progress, thumbRatio })
    }
  }, [])

  useEffect(() => {
    updateScroll()
  }, [columns, updateScroll])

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
        'relative flex w-fit items-stretch',
        'bg-white border border-black rounded-[4px] p-6',
        'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className="flex items-start gap-6 max-h-[386px] overflow-y-auto flex-1 scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {visibleColumns.map((col, colIdx) => (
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

      {overflows && (
        <div className="absolute right-1 top-1 bottom-1">
          <Scrollbar
            thumbRatio={scrollState.thumbRatio}
            scrollProgress={scrollState.progress}
            className="h-full"
          />
        </div>
      )}
    </div>
  )
}
