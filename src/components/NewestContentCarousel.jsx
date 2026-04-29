import { useCallback, useEffect, useRef, useState } from 'react'
import RoundFilledButton from './RoundFilledButton'

/**
 * NewestContentCarousel — section organism for the Learn/Explore page
 * (Figma node 7723-6704 "Newest released content", 2 variants).
 *
 * H3 section title above a 1280px-wide horizontal scroll row of
 * content cards (typically `NewContentBlock` instances with
 * `playOverlay`), with 32px circular prev / next nav buttons that
 * fade in/out based on scroll position. The row is sized to fit
 * exactly **four 302px cards** (4 × 302 + 3 × 24 gap = 1280) — the
 * canonical Figma layout — and the arrow click "page" is the same
 * 1280 + 24 = 1304 px so a full set of cards moves out and the next
 * four slide in.
 *
 * Atomic composition:
 *   - Title is a plain H3 (text-h3 font-demibold).
 *   - Card row is a slot — pass `children` (typically multiple
 *     `<NewContentBlock />`) so consumers control the data, the meta
 *     types, and the play handlers per card.
 *   - Nav arrows reuse `RoundFilledButton` with `type="moveLeft"` /
 *     `type="moveRight"` (32px), so the lime/ocean palette + hover
 *     swap match every other media-control button on the platform.
 *
 * Responsive arrow placement (Figma `inset-[9.85%_4.02%_0_4.02%]` —
 * 56px of breathing room each side of the row, accommodating the
 * 32px arrow + 24px gap):
 *   - **Wide** — when the section's available width is at least
 *     1280 + 2 × (32 + 24) = 1392 px, arrows sit absolute-positioned
 *     outside the row's edges, vertically centred against the cards.
 *   - **Narrow** — when there isn't room for the side padding, the
 *     arrows drop below the row, aligned to its left and right
 *     edges, with a 24 px gap underneath the cards.
 *
 * Scroll detection: a `useEffect` measures scrollLeft/scrollWidth/
 * clientWidth on mount + on scroll + on window resize, and stores
 * `canScrollLeft` + `canScrollRight` in state. Each arrow is
 * rendered with `opacity-0` / `pointer-events-none` when out of
 * range so layout doesn't shift; the buttons stay in the DOM so
 * keyboard tab order is stable.
 */
const ROW_WIDTH = 1280

export default function NewestContentCarousel({
  title = 'Newest released content',
  children,
  step = 1304,
  gap = 24,
  arrowSize = 32,
  arrowGap = 24,
  className = '',
  ariaLabel,
}) {
  const sectionRef = useRef(null)
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [arrowsBelow, setArrowsBelow] = useState(false)

  const update = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 1)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1)
  }, [])

  // Layout detection: when the section's outer width can't fit the
  // 1280 px row plus the side gutters needed for outboard arrows,
  // fall back to "arrows below" mode.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined
    const sideGutter = arrowSize + arrowGap
    const minOutboardWidth = ROW_WIDTH + sideGutter * 2
    const ro = new ResizeObserver(() => {
      setArrowsBelow(el.clientWidth < minOutboardWidth)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [arrowSize, arrowGap])

  useEffect(() => {
    update()
    const el = scrollRef.current
    if (!el) return undefined
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [update])

  // Re-measure when children change (e.g. items reload).
  useEffect(() => { update() }, [children, update])

  const scrollBy = (delta) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  // Position style for the outboard mode — anchored to each side of
  // the row, fully outside it with `arrowGap` of breathing room.
  const leftStyle  = { left:  -(arrowSize + arrowGap) }
  const rightStyle = { right: -(arrowSize + arrowGap) }

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className={`relative w-full ${className}`}
    >
      {/* Header — aligned to the row's left edge (Figma node 7723-6155
          sits at the same `4.02%` left inset as the row) by wrapping
          it in the same 1280 px capped column the row uses. */}
      <div className="mx-auto mb-[16px]" style={{ maxWidth: ROW_WIDTH }}>
        <h3 className="text-h3 font-demibold text-black leading-[29.3px]">
          {title}
        </h3>
      </div>

      {/* Row wrapper — caps at 1280 px and centres in the available
          space. `relative` anchors the outboard arrows. `items-stretch`
          on the inner row pairs with each card carrying `h-full` so all
          cards in a page equalise to the tallest sibling's height
          (matches Figma's `self-stretch` / `h-full` per card). */}
      <div className="relative mx-auto" style={{ maxWidth: ROW_WIDTH }}>
        <div
          ref={scrollRef}
          className="flex items-stretch overflow-x-auto scrollbar-hide"
          style={{ gap }}
        >
          {children}
        </div>

        {/* Outboard arrows — only rendered in the wide-layout mode.
            Vertically centred against the row. */}
        {!arrowsBelow && (
          <>
            <CarouselArrow
              direction="left"
              size={arrowSize}
              visible={canScrollLeft}
              onClick={() => scrollBy(-step)}
              style={leftStyle}
              positionClass="top-1/2 -translate-y-1/2"
            />
            <CarouselArrow
              direction="right"
              size={arrowSize}
              visible={canScrollRight}
              onClick={() => scrollBy(step)}
              style={rightStyle}
              positionClass="top-1/2 -translate-y-1/2"
            />
          </>
        )}
      </div>

      {/* Below-row arrows — narrow-layout fallback. 24 px below the
          cards (`mt-[24px]`), full row width, justified to the row's
          left and right edges. */}
      {arrowsBelow && (
        <div
          className="mx-auto flex items-center justify-between mt-[24px]"
          style={{ maxWidth: ROW_WIDTH }}
        >
          <CarouselArrowInline
            direction="left"
            size={arrowSize}
            visible={canScrollLeft}
            onClick={() => scrollBy(-step)}
          />
          <CarouselArrowInline
            direction="right"
            size={arrowSize}
            visible={canScrollRight}
            onClick={() => scrollBy(step)}
          />
        </div>
      )}
    </section>
  )
}

// Outboard variant — absolutely positioned wrapper around the
// canonical RoundFilledButton. Hidden state keeps the button in the
// DOM (`pointer-events-none` via the wrapper) so layout stays stable
// across scroll positions.
function CarouselArrow({ direction, size, visible, onClick, style, positionClass = '' }) {
  return (
    <div
      aria-hidden={!visible}
      style={style}
      className={`
        absolute z-10 transition-opacity
        ${positionClass}
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `.trim()}
    >
      <RoundFilledButton
        type={direction === 'left' ? 'moveLeft' : 'moveRight'}
        size={size}
        onClick={onClick}
        ariaLabel={direction === 'left' ? 'Scroll left' : 'Scroll right'}
      />
    </div>
  )
}

// Inline variant — used in the below-row narrow layout. Identical
// fade-out behaviour but rendered in normal flow so `justify-between`
// can split the pair to the row's edges.
function CarouselArrowInline({ direction, size, visible, onClick }) {
  return (
    <div
      aria-hidden={!visible}
      className={`
        transition-opacity
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `.trim()}
    >
      <RoundFilledButton
        type={direction === 'left' ? 'moveLeft' : 'moveRight'}
        size={size}
        onClick={onClick}
        ariaLabel={direction === 'left' ? 'Scroll left' : 'Scroll right'}
      />
    </div>
  )
}
