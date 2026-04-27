/**
 * InPersonInterviewHeader — In-person interview page header
 * (Figma node 16333-58065).
 *
 * 1062px white page header crowning the in-person interview view.
 * Differs from `CoPilotHeader` in three ways: it sits on the desktop
 * page (not the conferencing-app side panel), it carries the
 * `RecordingComponent` toggle on the right (no close button), and it
 * lays the meta row (`Hire with SocialTalent | Role: {role} | Round
 * N`) horizontally above the candidate name rendered as an H3.
 *
 *   ┌──────────────────────────────────────────────────────┐
 *   │ [AI] Hire with SocialTalent | Role: …  | Round 1     │
 *   │ Ethan Sunburst                                       │  Recording
 *   └──────────────────────────────────────────────────────┘    [● ●●●]  ⏸
 *
 * Atomic composition: `AiPoweredIcon` + `RecordingComponent`. Vertical
 * 14px hairline dividers between the meta cells follow the
 * `CoPilotHeader` `w-px h-[14px] bg-black` pattern.
 *
 * Recording state is forwarded to `RecordingComponent` via the
 * `recording` / `defaultRecording` / `onRecordingChange` props so a
 * parent page can persist the state (or supply its own recording
 * service); leave them off and the header manages it internally.
 */

import { AiPoweredIcon } from '../Icons'
import RecordingComponent from './RecordingComponent'

export default function InPersonInterviewHeader({
  brandLabel = 'Hire with SocialTalent',
  role = 'Product marketing manager',
  round = 'Round 1',
  name = 'Ethan Sunburst',
  recording,
  defaultRecording = true,
  onRecordingChange,
  width = 1062,
  className = '',
}) {
  return (
    <header
      className={`bg-white flex items-center justify-between py-[24px] ${className}`}
      style={{ width }}
    >
      {/* Left column — meta row + candidate name */}
      <div className="flex flex-col gap-[16px] items-start w-[628px]">
        {/* Meta row: AI brand | Role | Round */}
        <div className="flex gap-[8px] items-center">
          <div className="flex gap-[12px] h-[20px] items-center">
            <span className="inline-flex text-black">
              <AiPoweredIcon size={20} />
            </span>
            <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
              {brandLabel}
            </p>
          </div>

          {role && (
            <>
              <span className="w-px h-[14px] bg-black" aria-hidden="true" />
              <p className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
                {`Role: ${role}`}
              </p>
            </>
          )}

          {round && (
            <>
              <span className="w-px h-[14px] bg-black" aria-hidden="true" />
              <p className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
                {round}
              </p>
            </>
          )}
        </div>

        {/* Candidate name */}
        <h1 className="text-h3 font-demibold leading-[29.3px] text-black whitespace-nowrap">
          {name}
        </h1>
      </div>

      {/* Right cluster — recording control */}
      <RecordingComponent
        recording={recording}
        defaultRecording={defaultRecording}
        onChange={onRecordingChange}
      />
    </header>
  )
}
