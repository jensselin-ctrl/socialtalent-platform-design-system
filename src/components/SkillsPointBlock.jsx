/**
 * SkillsPointBlock — Skill / point summary stub
 *
 * Figma node 1808-2557. Compact title + subtitle + outlined "Improve"
 * CTA. Used on the skills / points sections of the My-progress page
 * (one block per skill or category).
 *
 * Layout:
 *   • Title + subtitle stack — 16px DemiBold heading, 1px gap,
 *     12px DemiBold subtitle (e.g. "0 total points")
 *   • 12px gap
 *   • Canonical `Button variant="secondary" size="small"` with
 *     `ArrowRightIcon` — matches the Figma CTA spec 1:1
 *     (px-4 py-2 / 12px gap / 12px DemiBold emerald text /
 *      emerald ring / 12px arrow)
 *
 * Props:
 *   title       string    default: 'Title'
 *   subtitle    string    default: '0 total points'
 *   ctaLabel    string    default: 'Improve'
 *   onImprove   function  — fired by the CTA
 *   className   string
 */

import { ArrowRightIcon } from '../Icons'
import Button from './Button'

export default function SkillsPointBlock({
  title = 'Title',
  subtitle = '0 total points',
  ctaLabel = 'Improve',
  onImprove,
  className = '',
}) {
  return (
    <div
      className={[
        'flex flex-col gap-[12px] items-start',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex flex-col gap-px items-start text-black whitespace-nowrap">
        <p className="text-accent font-demibold leading-[20px]">{title}</p>
        <p className="text-xs-strong font-demibold leading-[14px]">{subtitle}</p>
      </div>
      <Button
        variant="secondary"
        size="small"
        iconRight={<ArrowRightIcon />}
        onClick={onImprove}
      >
        {ctaLabel}
      </Button>
    </div>
  )
}
