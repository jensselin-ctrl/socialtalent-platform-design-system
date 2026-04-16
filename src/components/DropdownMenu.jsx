/**
 * DropdownMenu — Dropdown options panel
 *
 * Container that wraps DropdownMenuItem components in a bordered panel.
 * Items stretch to the full width of the container. Width is determined
 * by the longest item text unless overridden via className.
 *
 * Max height 386px — when content overflows, a Scrollbar appears on the
 * right side with 4px padding on each side.
 *
 * Props:
 *   options    string[]  — list of option labels
 *   selected   string    — currently selected option (highlights with ocean bg)
 *   onSelect   function  — called with option label on click
 *   className  string
 */

import { useRef, useState, useCallback, useEffect } from 'react'
import DropdownMenuItem from './DropdownMenuItem'
import Scrollbar from './Scrollbar'

export default function DropdownMenu({
  options = [],
  selected,
  onSelect,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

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
  }, [options, updateScroll])

  return (
    <div
      className={[
        'flex w-fit',
        overflows ? 'pl-[2px] pt-[2px] pb-[2px]' : 'p-[2px]',
        'bg-white border border-black rounded-[4px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className={[
          'flex flex-col gap-[2px] max-h-[386px] overflow-y-auto flex-1 scrollbar-hide',
          overflows ? '' : 'pr-0',
        ].filter(Boolean).join(' ')}
        style={{ scrollbarWidth: 'none' }}
      >
        {options.map(option => (
          <DropdownMenuItem
            key={option}
            label={option}
            selected={option === selected}
            onClick={() => onSelect?.(option)}
            className="w-full"
          />
        ))}
      </div>

      {overflows && (
        <div className="pl-1 pr-1 py-1 flex items-stretch">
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
