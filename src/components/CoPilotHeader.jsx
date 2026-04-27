/**
 * CoPilotHeader — Interview-assistant header card (Figma node 12591-9768).
 *
 * White card crowning the in-interview AI assistant panel. Three stacked
 * text blocks on the left + a 20px close button on the right:
 *
 *   1. Brand row     — 20px `AiPoweredIcon` + "Hire with SocialTalent"
 *                      (14px DemiBold)
 *   2. Candidate name — 16px DemiBold
 *   3. Meta row       — "Role: {role}" + 1px hairline divider + "Round N"
 *                       (10px Regular)
 *
 * Atomic composition: `AiPoweredIcon` + `XIcon` + `IconActionButton`-style
 * close action. The close button itself is inlined as a plain 20px hit
 * target — `IconActionButton` would surface a lime hover bg + ocean
 * tooltip, both of which Figma's spec doesn't show here.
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
  className = '',
}) {
  return (
    <div
      className={`bg-white flex items-start justify-between p-[24px] ${className}`}
      style={{ width }}
    >
      <div className="flex flex-col gap-[12px] items-start w-[275px]">
        {/* Brand row */}
        <div className="flex gap-[12px] h-[20px] items-center w-full">
          <AiPoweredIcon size={20} />
          <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
            {brandLabel}
          </p>
        </div>

        {/* Candidate name + meta */}
        <div className="flex flex-col gap-[2px] items-start">
          <p className="text-accent font-demibold leading-[20px] text-black whitespace-nowrap">
            {name}
          </p>
          <div className="flex gap-[8px] items-center self-stretch">
            <p className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
              {`Role: ${role}`}
            </p>
            {round && (
              <>
                <span className="self-stretch w-px bg-black" aria-hidden="true" />
                <p className="text-xxs font-regular leading-[14px] text-black whitespace-nowrap">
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
        className="size-[20px] inline-flex items-center justify-center text-black"
      >
        <XIcon size={20} />
      </button>
    </div>
  )
}
