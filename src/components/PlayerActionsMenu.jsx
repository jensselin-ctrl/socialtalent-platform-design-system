/**
 * PlayerActionsMenu — Player-page action row (Figma node 938-5472, 5
 * variants: Default + recommend / save / report / copy link).
 *
 * Right-aligned row of four 20px icon triggers (Recommend · Save ·
 * Report issue · Copy link). Each trigger opens its own
 * `DropdownMenu` panel beneath it on hover / focus, populated with
 * context-specific options (Learning path / Mission / Course, or a
 * single multi-line "Report an issue" item).
 *
 * Reuses the same trigger + absolute panel pattern as `DotsMenu` /
 * `DropdownMenuDotsExample`:
 *   - Hover the icon (or its panel) → menu opens.
 *   - Leave both → menu closes.
 *   - Keyboard focus on the icon also opens; blur closes.
 *   - Press Escape → closes immediately.
 *
 * Each panel right-anchors to its own trigger icon (panel right edge
 * is flush with the icon's right edge), matching the canonical
 * `DotsMenu` behaviour.
 *
 * Props:
 *   onSelect    function(action, option)
 *                 action ∈ 'recommend' | 'save' | 'report' | 'copy-link'
 *                 option = the chosen menu label
 *   className   string — applied to the outer wrapper
 */

import { useCallback, useEffect, useState } from 'react'
import DropdownMenu from './DropdownMenu'
import {
  RecommendIcon,
  SaveIcon,
  ReportIssueIcon,
  CopyLinkIcon,
} from '../Icons'

const ACTIONS = [
  {
    id: 'recommend',
    Icon: RecommendIcon,
    label: 'Recommend',
    align: 'right',
    options: [
      'Recommend this learning path',
      'Recommend this mission',
      'Recommend this course',
    ],
  },
  {
    id: 'save',
    Icon: SaveIcon,
    label: 'Save',
    align: 'right',
    options: [
      'Save this learning path',
      'Save this mission',
      'Save this course',
    ],
  },
  {
    id: 'report',
    Icon: ReportIssueIcon,
    label: 'Report issue',
    align: 'right',
    // 2-line item — rendered via a custom panel because the standard
    // `DropdownMenuItem` is `whitespace-nowrap`. Lines mirror Figma.
    customPanel: ['Report an issue with this', 'Content to SocialTalent'],
  },
  {
    id: 'copy-link',
    Icon: CopyLinkIcon,
    label: 'Copy link',
    align: 'right',
    options: [
      'Copy a link to this learning path',
      'Copy a link to this mission',
      'Copy a link to this course',
    ],
  },
]

function ActionTrigger({ action, onSelect }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const handleSelect = useCallback((option) => {
    onSelect?.(action.id, option)
    setOpen(false)
  }, [onSelect, action.id])

  const alignClass = action.align === 'right' ? 'right-0' : 'left-0'
  const Icon = action.Icon

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={action.label}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center justify-center shrink-0 size-[20px]"
      >
        <Icon size={20} />
      </button>

      {open && (
        <div className={`absolute top-full ${alignClass} pt-[6px] z-20`}>
          {action.customPanel ? (
            <div className="flex w-fit p-[2px] bg-white border border-black rounded-[4px]">
              <button
                type="button"
                onClick={() => handleSelect(action.customPanel.join(' '))}
                className="px-[9px] py-[13px] rounded-[2px] text-xs font-demibold leading-[14px] text-left bg-frost text-black hover:bg-emerald hover:text-white transition-colors"
              >
                {action.customPanel.map((line, i) => (
                  <p key={i} className="leading-[14px] whitespace-nowrap">{line}</p>
                ))}
              </button>
            </div>
          ) : (
            <DropdownMenu
              options={action.options}
              onSelect={handleSelect}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default function PlayerActionsMenu({ onSelect, className = '' }) {
  return (
    <div
      className={`inline-flex items-center justify-end gap-[16px] ${className}`}
    >
      {ACTIONS.map((action) => (
        <ActionTrigger
          key={action.id}
          action={action}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
