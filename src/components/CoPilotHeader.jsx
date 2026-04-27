/**
 * CoPilotHeader — Interview-assistant header card
 * (Figma node 12591-9767 light / 16974-37450 dark).
 *
 * White (or black, in dark mode) card crowning the in-interview AI
 * assistant panel. Three stacked text blocks on the left + a 20px
 * close button on the right:
 *
 *   1. Brand row     — 20px `AiPoweredIcon` + "Hire with SocialTalent"
 *                      (14px DemiBold)
 *   2. Candidate name — 16px DemiBold
 *   3. Meta row       — "Role: {role}" + 1px hairline divider + "Round N"
 *                       (10px Regular)
 *
 * `darkMode` swaps the palette only — the layout stays identical:
 *   bg-white → bg-black     (#1D1D1B)
 *   text-black → text-white (all three text rows, hairline divider,
 *                            AI glyph, and X close icon)
 *
 * Atomic composition: `AiPoweredIcon` + `XIcon`. The close button is
 * inlined (not `IconActionButton`) — Figma doesn't show a lime hover
 * bg or tooltip here.
 */

import { AiPoweredIcon, XIcon } from '../Icons'

export default function CoPilotHeader({
  brandLabel = 'Hire with SocialTalent',
  name = 'Ethan Sunburst',
  role = 'Product marketing manager',
  round = 'Round 1',
  onClose,
  closeAriaLabel = 'Close',
  width = 375,
  darkMode = false,
  className = '',
}) {
  const surfaceClass = darkMode ? 'bg-black' : 'bg-white'
  const textClass = darkMode ? 'text-white' : 'text-black'
  const dividerClass = darkMode ? 'bg-white' : 'bg-black'

  return (
    <div
      className={`${surfaceClass} flex items-start justify-between p-[24px] ${className}`}
      style={{ width }}
    >
      <div className="flex flex-col gap-[12px] items-start w-[275px]">
        {/* Brand row */}
        <div className="flex gap-[12px] h-[20px] items-center w-full">
          <span className={`inline-flex ${textClass}`}>
            <AiPoweredIcon size={20} />
          </span>
          <p className={`text-sm-strong font-demibold leading-[18px] whitespace-nowrap ${textClass}`}>
            {brandLabel}
          </p>
        </div>

        {/* Candidate name + meta */}
        <div className="flex flex-col gap-[2px] items-start">
          <p className={`text-accent font-demibold leading-[20px] whitespace-nowrap ${textClass}`}>
            {name}
          </p>
          <div className="flex gap-[8px] items-center self-stretch">
            <p className={`text-xxs font-regular leading-[14px] whitespace-nowrap ${textClass}`}>
              {`Role: ${role}`}
            </p>
            {round && (
              <>
                <span className={`self-stretch w-px ${dividerClass}`} aria-hidden="true" />
                <p className={`text-xxs font-regular leading-[14px] whitespace-nowrap ${textClass}`}>
                  {round}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label={closeAriaLabel}
        className={`size-[20px] inline-flex items-center justify-center ${textClass}`}
      >
        <XIcon size={20} />
      </button>
    </div>
  )
}
