/**
 * PlayerSidebar — Player-page mission sidebar (Figma 2-3946 / 3-1100)
 *
 * Two states drive the whole shell:
 *
 *   open = false → 85px-wide pistache rail with a `CloseOpenArrows`
 *                  pointing right at the top (click expands).
 *   open = true  → 326px-wide sidebar with:
 *                    • 40px pistache top bar holding `CloseOpenArrows`
 *                      pointing left on the right edge (click collapses)
 *                    • a 316px column of <MissionBlock> rows separated by
 *                      2px black-10 dividers (top padding 40 to clear the
 *                      bar, bottom padding 80)
 *                    • a 4px overlay `Scrollbar` floating along the right
 *                      edge using the canonical `right-[4px] top-[46px]
 *                      bottom-[8px]` geometry — only rendered when the
 *                      mission stack overflows.
 *
 * Heights are intentionally different: open is fixed at 537px (the player
 * card sits beside it), closed is 673px (the player card extends to fill
 * the space the sidebar vacates).
 *
 * Children are the open-state mission blocks; nested fragments are flattened
 * automatically so consumers can inline rows or pull from arrays.
 *
 * Props:
 *   open       boolean                                  default false
 *   onToggle   function (called by both rails)
 *   children   mission rows (rendered when open)
 *   className  string
 */

import {
  Children,
  Fragment,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import CloseOpenArrows from './CloseOpenArrows'
import Scrollbar from './Scrollbar'

const Divider = () => (
  <div className="h-[2px] w-[316px] bg-black-10 shrink-0" />
)

function flattenChildren(children) {
  return Children.toArray(children).flatMap(child => {
    if (isValidElement(child) && child.type === Fragment) {
      return flattenChildren(child.props.children)
    }
    return child
  }).filter(Boolean)
}

export default function PlayerSidebar({
  open = false,
  onToggle,
  children,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [overflows, setOverflows] = useState(false)
  const [scrollState, setScrollState] = useState({ thumbRatio: 1, progress: 0 })

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollTop, scrollHeight, clientHeight } = el
    const overflow = scrollHeight > clientHeight + 1
    setOverflows(overflow)
    if (!overflow) {
      setScrollState({ thumbRatio: 1, progress: 0 })
      return
    }
    setScrollState({
      thumbRatio: clientHeight / scrollHeight,
      progress: scrollTop / (scrollHeight - clientHeight),
    })
  }, [])

  useEffect(() => {
    updateScroll()
  }, [updateScroll, children, open])

  if (!open) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={`group relative w-[85px] h-[673px] bg-pistache ${className}`}
      >
        <span className="absolute top-[20px] left-[calc(50%+3px)] -translate-x-1/2">
          <CloseOpenArrows direction="right" />
        </span>
      </button>
    )
  }

  const rows = flattenChildren(children)

  return (
    <div className={`relative w-[326px] h-[537px] bg-white ${className}`}>
      {/* Scroll viewport — sits under the absolute close bar via pt-[40px].
          Native scrollbar is hidden so the platform `Scrollbar` overlays. */}
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className="absolute inset-0 overflow-y-auto scrollbar-hide pt-[40px] pb-[80px]"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="flex flex-col items-start w-[316px]">
          {rows.map((row, i) => (
            <Fragment key={i}>
              {i > 0 && <Divider />}
              {row}
            </Fragment>
          ))}
        </div>
      </div>

      {/* Overlay scrollbar — canonical right-[4px] geometry, top/bottom
          mirror the inner scroll padding (40 bar + 6 ≈ 46 / 8). */}
      {overflows && (
        <div className="absolute right-[4px] top-[46px] bottom-[8px] flex items-stretch pointer-events-none">
          <Scrollbar
            thumbRatio={scrollState.thumbRatio}
            scrollProgress={scrollState.progress}
            className="h-full"
          />
        </div>
      )}

      {/* Close bar — sits on top of the scroll viewport */}
      <button
        type="button"
        onClick={onToggle}
        className="group absolute top-0 right-0 w-[326px] h-[40px] bg-pistache flex items-center justify-end pr-[15px]"
      >
        <CloseOpenArrows direction="left" />
      </button>
    </div>
  )
}
