/**
 * ShareActions — LinkedIn share + Download icon button pair
 *
 * Used on achievement and certificate cards to let users share to LinkedIn
 * or download their credential. Both buttons show a forest tooltip label
 * on hover. The `added` state dims both icons to pastel, indicating the
 * achievement has already been shared to LinkedIn.
 *
 * Props:
 *   added          boolean  — already shared to LinkedIn (icons dim to pastel)   default: false
 *   linkedInLabel  string   — tooltip for LinkedIn button when not yet added      default: 'Add to LinkedIn'
 *   addedLabel     string   — tooltip for LinkedIn button when already added      default: 'Achievement added'
 *   onLinkedIn     function — LinkedIn button click handler
 *   onDownload     function — Download button click handler
 *   className      string
 */

import { LinkedinIcon, DownloadIcon } from '../Icons'

function TooltipLabel({ children }) {
  return (
    <div className="
      absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2
      bg-forest rounded-[2px] px-[6px] py-[2px]
      whitespace-nowrap pointer-events-none
      opacity-0 group-hover:opacity-100 transition-opacity z-10
    ">
      <span className="text-xxs-strong font-demibold text-white leading-[14px]">
        {children}
      </span>
    </div>
  )
}

export default function ShareActions({
  added         = false,
  linkedInLabel = 'Add to LinkedIn',
  addedLabel    = 'Achievement added',
  onLinkedIn,
  onDownload,
  className     = '',
}) {
  const iconColor = added ? 'text-pastel' : 'text-emerald'

  return (
    <div className={`flex items-center gap-[14px] ${className}`}>

      {/* LinkedIn */}
      <div className="relative group">
        <button
          type="button"
          onClick={onLinkedIn}
          aria-label={added ? addedLabel : linkedInLabel}
          className="flex items-center justify-center"
        >
          <LinkedinIcon size={24} className={iconColor} />
        </button>
        <TooltipLabel>{added ? addedLabel : linkedInLabel}</TooltipLabel>
      </div>

      {/* Download */}
      <div className="relative group">
        <button
          type="button"
          onClick={onDownload}
          aria-label="Download"
          className="flex items-center justify-center"
        >
          <DownloadIcon size={24} className={iconColor} />
        </button>
        <TooltipLabel>Download</TooltipLabel>
      </div>

    </div>
  )
}
