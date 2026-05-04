/**
 * CloseOpenArrows — Animated fold-direction indicator (Figma 1830-13143)
 *
 * 25×20 box containing a 20×20 double-chevron (« or »). At rest the arrow
 * sits flush against the side OPPOSITE its direction; on hover it slides
 * 5px toward the direction it points — matching the 4 Figma symbols
 * "start left / move left / start right / move right".
 *
 * Typically embedded in a button (sidebar fold control etc). Wrap the
 * parent in `className="group"` to drive the hover animation, or pass
 * `state="start" | "move"` to lock it to a static frame (showcase use).
 *
 * Props:
 *   direction  'left' | 'right'                default: 'left'
 *   state      'start' | 'move' | undefined    default: undefined (auto via group-hover)
 *   className  string
 */

import { FoldLeftIcon, FoldRightIcon } from '../Icons'

export default function CloseOpenArrows({ direction = 'left', state, className = '' }) {
  const Icon = direction === 'left' ? FoldLeftIcon : FoldRightIcon

  // Rest position: arrow flush to the OPPOSITE side it points to.
  const restEdge = direction === 'left' ? 'right-0' : 'left-0'

  // Move offset: 5px toward the direction the arrow points.
  // Class strings are written out in full so Tailwind JIT picks them up.
  let transformClass
  if (state === 'move') {
    transformClass = direction === 'left' ? '-translate-x-[5px]' : 'translate-x-[5px]'
  } else if (state === 'start') {
    transformClass = 'translate-x-0'
  } else {
    transformClass = direction === 'left'
      ? 'translate-x-0 group-hover:-translate-x-[5px]'
      : 'translate-x-0 group-hover:translate-x-[5px]'
  }

  return (
    <div className={`relative w-[25px] h-[20px] ${className}`}>
      <Icon
        size={20}
        className={`absolute top-0 ${restEdge} transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${transformClass}`}
      />
    </div>
  )
}
