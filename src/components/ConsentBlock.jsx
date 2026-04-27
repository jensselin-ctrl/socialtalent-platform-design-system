/**
 * ConsentBlock — Interview-assistant recording-consent card
 * (Figma node 15323-20788, 4 variants).
 *
 * 295px frost card asking — and confirming — whether the candidate
 * consents to being recorded during a video interview. Four states
 * driven by `state`:
 *
 *   - 'ask'        → "Does the candidate give consent to be
 *                    recorded?" + No (red outline) / Yes (emerald
 *                    outline) CTA row.
 *   - 'confirmOff' → "Are you sure? This will turn off recording."
 *                    + Cancel (text) / Yes (emerald primary) CTA row.
 *   - 'allowed'    → "Candidate approved recording." + 20px emerald
 *                    `ChecklistCircleIcon`.
 *   - 'denied'     → "Recording has been turned off." + 20px red
 *                    `FailFilledIcon`.
 *
 * Atomic composition: reuses `ChecklistCircleIcon` and `FailFilledIcon`
 * (with their hardcoded SVG fills overridden via Tailwind arbitrary
 * `[&_circle]:fill-*` variants — same pattern used by `AccessIndicator`
 * and `Message`). The CTA buttons are inlined as compact 12px DemiBold
 * pills because the Figma spec uses 16px/8px padding + 12px text +
 * 12px icon — narrower than the canonical `Button` `size="small"`.
 */

import {
  ChecklistCircleIcon,
  FailFilledIcon,
} from '../Icons'

function StatusIcon({ tone }) {
  if (tone === 'positive') {
    return (
      <ChecklistCircleIcon
        size={20}
        className="[&_circle]:fill-emerald [&_path:last-child]:fill-white"
      />
    )
  }
  return (
    <FailFilledIcon
      size={20}
      className="[&_circle]:fill-stop"
    />
  )
}

function NoButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-stop rounded-[4px] px-[16px] py-[8px] flex items-center justify-between w-[76px] hover:bg-pear transition-colors"
    >
      <span className="text-xs-strong font-demibold leading-[14px] text-stop">
        No
      </span>
      <FailFilledIcon size={12} className="[&_circle]:fill-stop" />
    </button>
  )
}

function YesOutlineButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-emerald rounded-[4px] px-[16px] py-[8px] flex items-center justify-center gap-[12px] hover:bg-pear transition-colors"
    >
      <span className="text-xs-strong font-demibold leading-[14px] text-emerald">
        Yes
      </span>
      <ChecklistCircleIcon
        size={12}
        className="[&_circle]:fill-emerald [&_path:last-child]:fill-white"
      />
    </button>
  )
}

function CancelButton({ onClick, label = 'Cancel', darkMode = false }) {
  // Ghost / transparent CTA — follows the platform-wide ghost-button
  // convention: always `bg-pear` + black text on hover, regardless of
  // surface. In dark mode the resting label is white (against the
  // ocean card) but the hover state explicitly flips to black so the
  // pear pill reads correctly with dark text.
  const text = darkMode
    ? 'text-white hover:text-black'
    : 'text-black'
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[4px] px-[16px] py-[8px] text-xs-strong font-demibold leading-[14px] transition-colors hover:bg-pear ${text}`}
    >
      {label}
    </button>
  )
}

function YesPrimaryButton({ onClick, label = 'Yes' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-emerald rounded-[4px] px-[16px] py-[8px] text-xs-strong font-demibold leading-[14px] text-white hover:bg-leaf transition-colors"
    >
      {label}
    </button>
  )
}

export default function ConsentBlock({
  state = 'ask',
  question = 'Does the candidate give consent\nto be recorded?',
  confirmLabel = 'Are you sure? This will turn off recording.',
  allowedLabel = 'Candidate approved recording.',
  deniedLabel = 'Recording has been turned off.',
  onYes,
  onNo,
  onCancel,
  onConfirm,
  width = 295,
  darkMode = false,
  className = '',
}) {
  const isStatus = state === 'allowed' || state === 'denied'
  const layout = isStatus ? 'flex-row justify-center' : 'flex-col'

  let body = null
  let action = null

  if (state === 'ask') {
    body = question
    action = (
      <div className="flex gap-[24px] items-center">
        <NoButton onClick={onNo} />
        <YesOutlineButton onClick={onYes} />
      </div>
    )
  } else if (state === 'confirmOff') {
    body = confirmLabel
    action = (
      <div className="flex gap-[24px] items-center">
        <CancelButton onClick={onCancel} darkMode={darkMode} />
        <YesPrimaryButton onClick={onConfirm} />
      </div>
    )
  } else if (state === 'allowed') {
    body = allowedLabel
    action = <StatusIcon tone="positive" />
  } else if (state === 'denied') {
    body = deniedLabel
    action = <StatusIcon tone="negative" />
  }

  // Dark-mode swap (Figma node 16974-37532): the card surface flips
  // from frost → ocean and the body copy flips from black → white.
  // Yes / No outlined CTAs keep their white background + red / emerald
  // text — they need to stay legible against the ocean card too — and
  // the Yes filled CTA is already emerald + white. Status icons
  // (allowed check / denied X) keep their emerald / stop disc.
  const surface = darkMode ? 'bg-ocean' : 'bg-frost'
  const bodyText = darkMode ? 'text-white' : 'text-black'

  return (
    <div
      className={`${surface} rounded-[5px] p-[16px] flex gap-[16px] items-center ${layout} ${className}`}
      style={{ width }}
    >
      <p
        className={`text-xs font-medium leading-[14px] text-center whitespace-pre-line ${bodyText} ${isStatus ? '' : 'w-full'}`}
      >
        {body}
      </p>
      {action}
    </div>
  )
}
