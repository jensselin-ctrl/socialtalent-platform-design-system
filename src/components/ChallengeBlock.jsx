/**
 * ChallengeBlock — 316×72 footer used at the bottom of an open mission block
 * (Figma 867-4737).
 *
 * Three states × idle/hover frames:
 *
 *   locked     idle  bg-black-5  + lock icon (black) + "Challenge locked"
 *              hover bg-black-75 + lock icon (white) + "Watch all of the
 *                                                      content in this
 *                                                      mission to unlock
 *                                                      the challenge"
 *   available  idle  bg-emerald + challenge icon (white) + "Take the challenge"
 *              hover bg-leaf    + challenge icon (white) + "Take the challenge"
 *   completed  idle  bg-emerald + checked-filled icon  + "Challenge completed"
 *              hover bg-leaf    + checked-filled icon  + "Challenge completed"
 *
 * Only `available` is interactive — `locked` and `completed` render as
 * non-button containers (the locked hover state still uses CSS hover so that
 * the message swap is reachable via pointer).
 *
 * Props:
 *   state     'locked' | 'available' | 'completed'   default 'locked'
 *   hovered   boolean — force the hover frame        default false
 *   onClick   function (only fires for `available`)
 *   className string
 */

import { LockIcon, ChallengeIcon, CheckIcon } from '../Icons'

function CompletedDisc() {
  return (
    <span className="relative shrink-0 size-[24px] rounded-full bg-white flex items-center justify-center text-emerald">
      <CheckIcon size={14} />
    </span>
  )
}

export default function ChallengeBlock({
  state = 'locked',
  hovered = false,
  onClick,
  className = '',
}) {
  const base = `group flex items-center gap-[17px] w-[316px] h-[72px] px-[16px] transition-colors ${className}`

  if (state === 'locked') {
    const bg = hovered
      ? 'bg-black-75'
      : 'bg-black-5 hover:bg-black-75'
    return (
      <div className={`${bg} ${base}`}>
        <span className={`shrink-0 transition-colors ${hovered ? 'text-white' : 'text-black group-hover:text-white'}`}>
          <LockIcon size={24} />
        </span>
        <span className="relative w-[231px] flex-1">
          <span
            className={`block text-[16px] leading-[20px] font-demibold text-black transition-opacity ${
              hovered ? 'opacity-0' : 'group-hover:opacity-0'
            }`}
          >
            Challenge locked
          </span>
          <span
            className={`absolute inset-0 flex items-center text-[14px] leading-[17px] font-medium text-white transition-opacity ${
              hovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            Watch all of the content in this mission to unlock the challenge
          </span>
        </span>
      </div>
    )
  }

  if (state === 'completed') {
    const bg = hovered ? 'bg-leaf' : 'bg-emerald hover:bg-leaf'
    return (
      <div className={`${bg} ${base}`}>
        <CompletedDisc />
        <span className="text-[16px] leading-[20px] font-demibold text-white">
          Challenge completed
        </span>
      </div>
    )
  }

  // available
  const bg = hovered ? 'bg-leaf' : 'bg-emerald hover:bg-leaf'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${bg} ${base}`}
    >
      <span className="shrink-0 text-white">
        <ChallengeIcon size={24} />
      </span>
      <span className="text-[16px] leading-[20px] font-demibold text-white">
        Take the challenge
      </span>
    </button>
  )
}
