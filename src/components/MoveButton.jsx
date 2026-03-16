/**
 * MoveButton — Scroll-to-top / scroll-to-bottom floating button
 *
 * Props:
 *   direction   "up" | "down"   default: "down"
 *   ariaLabel   string — overrides default label (WCAG 4.1.2)
 *   onClick     function
 *   buttonType  string          default: "button"
 *   className   string
 */

import { ArrowUpIcon, ArrowDownIcon } from '../Icons'

export default function MoveButton({
  direction = 'down',
  ariaLabel,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const defaultLabel = direction === 'up' ? 'Scroll to top' : 'Scroll to bottom'

  const classes = [
    'inline-flex items-center justify-center cursor-pointer',
    'size-[60px] rounded-full',
    'bg-white hover:bg-frost',
    'shadow-[0_0_10px_0_rgba(29,29,27,0.13)]',
    'transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={buttonType}
      onClick={onClick}
      aria-label={ariaLabel ?? defaultLabel}
      className={classes}
    >
      {direction === 'up'
        ? <ArrowUpIcon size={24} />
        : <ArrowDownIcon size={24} />
      }
    </button>
  )
}
