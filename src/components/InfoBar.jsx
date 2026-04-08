/**
 * InfoBar — Content badge for New, Added AI, and Refreshed content states
 *
 * Props:
 *   type      string  — 'new' | 'addedAI' | 'refreshed'   default: 'new'
 *   size      string  — 'normal' | 'small'                 default: 'normal'
 *   className string
 */

import { StarFilledIcon, AiPoweredIcon, ResetIcon } from '../Icons'

const CONFIG = {
  new: {
    label:     'New',
    bg:        'bg-forest',
    textColor: 'text-white',
    Icon:      StarFilledIcon,
  },
  addedAI: {
    label:     'Added',
    bg:        'bg-pistache',
    textColor: 'text-black',
    Icon:      AiPoweredIcon,
  },
  refreshed: {
    label:     'Refreshed',
    bg:        'bg-pear',
    textColor: 'text-black',
    Icon:      ResetIcon,
  },
}

export default function InfoBar({ type = 'new', size = 'normal', className = '' }) {
  const { label, bg, textColor, Icon } = CONFIG[type] ?? CONFIG.new

  const isNormal  = size === 'normal'
  const padding   = isNormal ? 'px-[12px] py-[8px]'  : 'px-[8px] py-[6px]'
  const gap       = isNormal ? 'gap-[8px]'            : 'gap-[6px]'
  const textSize  = isNormal ? 'text-xs-strong'       : 'text-xxs-strong'
  const iconSize  = isNormal ? 16                     : 12

  return (
    <div className={`inline-flex items-center rounded-[4px] ${bg} ${padding} ${gap} ${textColor} ${className}`}>
      <span className={`font-demibold leading-[14px] whitespace-nowrap ${textSize}`}>
        {label}
      </span>
      <Icon size={iconSize} />
    </div>
  )
}
