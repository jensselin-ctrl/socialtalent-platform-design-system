/**
 * Dropdown — Filter dropdown trigger
 *
 * Pill trigger that opens a filter list. Four visual states driven by two props:
 *   - open={false} + count=0  → white bg, black border, chevron down
 *   - open={false} + count>0  → white bg, black border, lime count badge, chevron down
 *   - open={true}  + count=0  → white bg, black border, chevron up
 *   - open={true}  + count>0  → emerald bg, white text, chevron up (no badge)
 *
 * Props:
 *   label      string   — trigger label (e.g. "Skills")
 *   open       boolean  — controlled open state                          default: false
 *   count      number   — number of filters applied (0 = none)           default: 0
 *   onClick    function — toggle handler
 *   className  string
 */

import { DropdownArrowDownIcon, DropdownArrowUpIcon } from '../Icons'
import AlertBadge from './AlertBadge'

export default function Dropdown({
  label = 'Skills',
  open = false,
  count = 0,
  onClick,
  className = '',
}) {
  const hasFilter = count > 0
  const isEmerald = open && hasFilter
  const hasWidthOverride = /(?:^|\s)w-/.test(className)

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={[
        'flex items-center justify-between gap-3',
        hasWidthOverride ? '' : 'w-[131px]',
        'px-4 py-3 rounded-[4px]',
        'text-sm-strong font-demibold text-left',
        'transition-colors',
        isEmerald
          ? 'bg-emerald text-white border border-emerald'
          : 'bg-white text-black border border-black',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="leading-[18px] whitespace-nowrap">{label}</span>

      <span className="flex items-center gap-3 shrink-0">
        {!open && hasFilter && <AlertBadge count={count} />}
        {open
          ? <DropdownArrowUpIcon size={18} color={isEmerald ? '#FFFFFF' : '#1D1D1B'} />
          : <DropdownArrowDownIcon size={18} />
        }
      </span>
    </button>
  )
}
