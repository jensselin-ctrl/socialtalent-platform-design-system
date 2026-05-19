/**
 * NudgeBlocks — Insights "nudge" card prompting a follow-up action
 *
 * Figma: node 17527-48450 ("Nudge blocks", State=Default).
 *
 * 390×auto snow card with a lime icon tile + close in the header, a
 * title + description body, and a ghost CTA bottom-right. Pure
 * composition — `IconActionButton` for the close action, `Button`
 * (intent="ghost" size="small") for the CTA.
 *
 * Props:
 *   icon         JSX                       — header icon (default 20px WarningIcon)
 *   title        string                    — title (14px DemiBold)
 *   description  string | JSX              — body copy (12px Regular)
 *   ctaLabel     string                    — CTA text (default "Send email")
 *   ctaIcon      JSX                       — CTA icon (default 12px EmailIcon)
 *   onCta        function
 *   onRemove     function                  — close button handler
 *   className    string
 */

import Button from './Button'
import IconActionButton from './IconActionButton'
import { WarningIcon, EmailIcon, XIcon } from '../Icons'

export default function NudgeBlocks({
  icon,
  title = 'Learners falling behind',
  description = '{X} users have not started or completed less than 40% of their learning path. Would you like to send them a reminder email?',
  ctaLabel = 'Send email',
  ctaIcon,
  onCta,
  onRemove,
  className = '',
}) {
  const headerIcon = icon ?? <WarningIcon size={20} />
  const buttonIcon = ctaIcon ?? <EmailIcon size={12} />

  return (
    <div className={`bg-snow rounded-[10px] p-[20px] w-[390px] flex flex-col gap-[12px] ${className}`.trim()}>
      <div className="flex items-start justify-between">
        <div className="bg-lime rounded-[4px] p-[8px] flex items-center justify-center shrink-0">
          {headerIcon}
        </div>
        <IconActionButton
          size="small"
          icon={<XIcon size={12} />}
          label="Remove"
          onClick={onRemove}
        />
      </div>

      <div className="flex flex-col items-end gap-[12px] w-full">
        <div className="flex flex-col gap-[4px] w-full text-black">
          <p className="text-sm-strong font-demibold">{title}</p>
          <p className="text-xs font-regular">{description}</p>
        </div>
        <Button intent="ghost" size="small" iconLeft={buttonIcon} onClick={onCta}>
          {ctaLabel}
        </Button>
      </div>
    </div>
  )
}
