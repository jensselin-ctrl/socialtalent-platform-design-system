/**
 * CarouselDots — Slide / carousel position indicator dots
 *
 * Renders a row of 8px dots: the active dot is filled black,
 * inactive dots are black-25 (light grey). Pass onChange to make
 * the dots clickable for direct slide navigation.
 *
 * Props:
 *   count     number   — total number of dots              default: 3
 *   active    number   — 0-based index of the active dot   default: 0
 *   onChange  function — (index: number) => void
 *   className string
 */

export default function CarouselDots({ count = 3, active = 0, onChange, className = '' }) {
  return (
    <div className={`flex items-center gap-[6px] ${className}`} role="tablist" aria-label="Slides">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === active}
          aria-label={`Slide ${i + 1}`}
          onClick={() => onChange?.(i)}
          className={`size-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald
            ${i === active ? 'bg-black' : 'bg-black-25 hover:bg-black-50'}
            ${!onChange ? 'pointer-events-none' : ''}`}
        />
      ))}
    </div>
  )
}
