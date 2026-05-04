/**
 * PlayerChoice — Player overlay menu pill (Figma 899-11081)
 *
 * Two sizes × three states = 6 frames.
 *
 *   small (71×30)  10px Medium label, p-[8px], rounded-[4px], items-center
 *   big   (98×40)  12px Medium label, px-[9px] py-[13px], NO rounded (sharp
 *                  corners per Figma), items-start
 *
 *   default   bg-black     + white text
 *   hover     bg-black-75  + white text
 *   selected  bg-white     + black text  (sticks regardless of hover)
 *
 * Props:
 *   size      'small' | 'big'   default 'small'
 *   label     string            default 'Captions off' (small) / 'Text goes here' (big)
 *   selected  boolean           default false — locks the white/black frame
 *   hovered   boolean           default false — force the hover frame (showcase use)
 *   onClick   function
 *   className string
 */

export default function PlayerChoice({
  size = 'small',
  label,
  selected = false,
  hovered = false,
  onClick,
  className = '',
}) {
  const isBig = size === 'big'

  const resolvedLabel = label ?? (isBig ? 'Text goes here' : 'Captions off')

  let bg
  let textColor
  if (selected) {
    bg = 'bg-white'
    textColor = 'text-black'
  } else if (hovered) {
    bg = 'bg-black-75'
    textColor = 'text-white'
  } else {
    bg = 'bg-black hover:bg-black-75'
    textColor = 'text-white'
  }

  const shape = isBig
    ? 'flex items-start px-[9px] py-[13px]'
    : 'flex items-center justify-center p-[8px] rounded-[4px]'

  const textSize = isBig
    ? 'text-[12px] leading-[14px]'
    : 'text-[10px] leading-[14px]'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`overflow-hidden transition-colors ${shape} ${bg} ${className}`}
    >
      <span className={`${textSize} font-medium whitespace-nowrap ${textColor}`}>
        {resolvedLabel}
      </span>
    </button>
  )
}
