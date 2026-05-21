import {
  LevelFundamentalsIcon,
  LevelIntermediateIcon,
  LevelAdvancedIcon,
  LevelExpertIcon,
} from '../Icons'

/**
 * LevelLabel — content-information level chip
 *
 * Figma node 9444-1307 — "Content information pop up / Level".
 * Pill-shaped chip pairing a level name with its 16px ladder icon. Four
 * variants ramping through the black-* scale:
 *   fundamentals → bg-black-5  / black text
 *   intermediate → bg-black-10 / black text
 *   advanced     → bg-black-25 / black text
 *   expert       → bg-black-75 / white text + icon
 *
 * Props:
 *   level      'fundamentals' | 'intermediate' | 'advanced' | 'expert'  default 'fundamentals'
 *   label      string   — overrides the default capitalised level name
 *   className  string
 */

const LEVEL_CONFIG = {
  fundamentals: {
    label: 'Fundamentals',
    Icon: LevelFundamentalsIcon,
    bg: 'bg-black-5',
    text: 'text-black',
  },
  intermediate: {
    label: 'Intermediate',
    Icon: LevelIntermediateIcon,
    bg: 'bg-black-10',
    text: 'text-black',
  },
  advanced: {
    label: 'Advanced',
    Icon: LevelAdvancedIcon,
    bg: 'bg-black-25',
    text: 'text-black',
  },
  expert: {
    label: 'Expert',
    Icon: LevelExpertIcon,
    bg: 'bg-black-75',
    text: 'text-white',
  },
}

export default function LevelLabel({
  level = 'fundamentals',
  label,
  className = '',
}) {
  const config = LEVEL_CONFIG[level] ?? LEVEL_CONFIG.fundamentals
  const { Icon } = config

  return (
    <div
      className={[
        'inline-flex items-center gap-[10px] px-[20px] py-[12px] rounded-[10px]',
        config.bg,
        config.text,
        className,
      ].filter(Boolean).join(' ')}
    >
      <p className="text-body font-regular whitespace-nowrap">
        {label ?? config.label}
      </p>
      <Icon size={16} />
    </div>
  )
}
