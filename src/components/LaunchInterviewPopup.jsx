/**
 * LaunchInterviewPopup — Modal shell for the launch-interview flow
 *
 * Figma node 16399-43840 ("Popup launch interview"). A 732px wide white
 * card that wraps one of the `Interview*Block` content stages with a
 * consistent icon + title header and a top-right close button.
 *
 * Variants in Figma map to three stages (same shell, different title +
 * body block):
 *   • "Launch interview"  → <InterviewMethodBlock />
 *   • "Select candidate"  → <InterviewCandidateBlock variant="list" />
 *   • "Select round"      → <InterviewRoundBlock />
 *
 * Rather than bake the stages in, this component is a thin shell — pass
 * the current stage's title and block as props, and swap them in the
 * parent as the user progresses through the flow.
 *
 * Props
 *   title      string     — centred 18px DemiBold heading. Required.
 *   icon       ReactNode  — 56px icon above the title
 *                              (default: <InterviewingIcon size={56} />)
 *   children   ReactNode  — the interview content block (renders below
 *                              the header with a 40px gap)
 *   onClose    function   — × button handler
 *   className  string
 *
 * Usage
 *   <LaunchInterviewPopup title="Launch interview" onClose={close}>
 *     <InterviewMethodBlock onSelect={pickMethod} />
 *   </LaunchInterviewPopup>
 *
 *   <LaunchInterviewPopup title="Select candidate" onClose={close}>
 *     <InterviewCandidateBlock variant="list" candidates={candidates} onSelect={pick} onAdd={openAdd} />
 *   </LaunchInterviewPopup>
 *
 *   <LaunchInterviewPopup title="Select round" onClose={close}>
 *     <InterviewRoundBlock onBack={back} onSelect={pickRound} />
 *   </LaunchInterviewPopup>
 */

import { XIcon, InterviewingIcon } from '../Icons'

export default function LaunchInterviewPopup({
  title,
  icon,
  children,
  onClose,
  className = '',
}) {
  const resolvedIcon = icon ?? <InterviewingIcon size={56} />

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={[
        'relative w-[732px] bg-white rounded-[10px]',
        // Figma "Pop up" shadow (same as Popup component)
        'shadow-[0px_0px_20px_0px_rgba(0,0,0,0.24)]',
        // Symmetric horizontal padding — X button is rendered absolutely,
        // so equal padding centres the content block in the 732px card.
        'pt-[33px] px-[56px] pb-[56px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Close (×) — top-right */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-[33px] right-[29px] size-[24px] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
      >
        <XIcon size={24} />
      </button>

      {/* Centred column: header (icon + title) then the stage block */}
      <div className="flex flex-col items-center gap-[40px]">
        <div className="flex flex-col items-center gap-[16px]">
          <div className="size-[56px] flex items-center justify-center">
            {resolvedIcon}
          </div>
          <p className="w-[519px] text-center text-h4 font-demibold text-black leading-[21.9px]">
            {title}
          </p>
        </div>

        {/* Body — the interview stage block */}
        {children}
      </div>
    </div>
  )
}
