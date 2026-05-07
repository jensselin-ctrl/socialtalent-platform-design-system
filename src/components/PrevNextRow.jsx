import { ArrowLeftIcon, ArrowRightIcon } from '../Icons'

export default function PrevNextRow({
  position = 'first',
  onPrev,
  onNext,
  prevLabel = 'Prew',
  nextLabel = 'Next',
  className = '',
}) {
  const showPrev = position === 'middle' || position === 'last'
  const showNext = position === 'first' || position === 'middle'

  // Default: Next-only → justify-end so the single CTA hugs the right.
  // Middle / End: 2 or 1 CTAs in a justify-between row so Prev sits left
  // and Next (when present) sits right. The Figma "End" variant is also
  // justify-between with just the Prev CTA, which naturally pushes it
  // to the start.
  const justify = position === 'first' ? 'justify-end' : 'justify-between'

  return (
    <div
      className={`flex items-center ${justify} w-[1216px] ${className}`}
      role="group"
      aria-label="Previous / next navigation"
    >
      {showPrev && (
        <CtaButton
          icon={<ArrowLeftIcon size={12} />}
          iconPosition="left"
          label={prevLabel}
          onClick={onPrev}
          ariaLabel="Previous"
        />
      )}
      {showNext && (
        <CtaButton
          icon={<ArrowRightIcon size={12} />}
          iconPosition="right"
          label={nextLabel}
          onClick={onNext}
          ariaLabel="Next"
        />
      )}
    </div>
  )
}

function CtaButton({ icon, iconPosition, label, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="
        flex items-center justify-center gap-[12px]
        px-[16px] py-[8px] rounded-[4px]
        hover:bg-pear transition-colors
      "
    >
      {iconPosition === 'left' && icon}
      <span className="text-[12px] font-demibold text-black leading-[14px] whitespace-nowrap">
        {label}
      </span>
      {iconPosition === 'right' && icon}
    </button>
  )
}
