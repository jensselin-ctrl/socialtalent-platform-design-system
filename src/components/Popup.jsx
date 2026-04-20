/**
 * Popup — Modal confirmation / informational popup window
 *
 * Card-style popup used for confirmations, warnings, and informational
 * dialogs (Figma node 1068-20298 — "Popup Are you sure / Questions").
 *
 * The component is composed of optional sections:
 *   • Top-right close (×) button — always rendered
 *   • Optional icon (56px) — centred above the title
 *   • Title (DemiBold 18px, centred, 519px wide)
 *   • Body (Regular 14px, left-aligned, 519px wide) — pass via `children`
 *   • Optional CTAs row (Cancel + primary CTA with arrow)
 *   • Optional "Don't display this message again" checkbox
 *
 * Card: 732px wide, white, rounded-10, soft 20px diffuse shadow.
 *
 * Props
 *   title              string     — Title text (DemiBold 18, centred)
 *   children           ReactNode  — Body copy under the title
 *   icon               ReactNode  — Optional 56px icon. Pass an icon element
 *                                   (e.g. <LearningPathIcon size={56} />). Omit
 *                                   for no icon.
 *   showCancel         boolean    — Render the Cancel + CTA buttons row (default false)
 *   cancelLabel        string     — Cancel button label (default "Cancel")
 *   ctaLabel           string     — Primary CTA label (default "CTA goes here")
 *   onCancel           function   — Called when Cancel is clicked
 *   onConfirm          function   — Called when primary CTA is clicked
 *   showDontShowAgain  boolean    — Render the "Don't display..." checkbox (default false)
 *   dontShowChecked    boolean    — Controlled checkbox state
 *   onDontShowChange   function   — `(checked: boolean) => void`
 *   dontShowLabel      string     — Override checkbox label
 *   onClose            function   — Called when the X button is clicked
 *   className          string
 *
 * Usage
 *   <Popup title="Are you sure?" onClose={...}>Body text</Popup>
 *   <Popup title="Confirm" icon={<LearningPathIcon size={56} />} showCancel
 *     onCancel={...} onConfirm={...} ctaLabel="Delete" onClose={...}>
 *     Body
 *   </Popup>
 *   <Popup title="Heads up" showDontShowAgain dontShowChecked={c}
 *     onDontShowChange={setC} onClose={...}>Body</Popup>
 */

import { useState } from 'react'
import { XIcon, ArrowRightIcon } from '../Icons'
import Checkbox from './Checkbox'

export default function Popup({
  title = 'Title goes here',
  children,
  icon,
  showCancel = false,
  cancelLabel = 'Cancel',
  ctaLabel = 'CTA goes here',
  onCancel,
  onConfirm,
  showDontShowAgain = false,
  dontShowChecked,
  onDontShowChange,
  dontShowLabel = 'Don’t display this message again',
  onClose,
  className = '',
}) {
  // Allow uncontrolled "don't show again" checkbox
  const isControlled = dontShowChecked !== undefined
  const [internalChecked, setInternalChecked] = useState(false)
  const checked = isControlled ? dontShowChecked : internalChecked
  const handleCheckChange = (e) => {
    const next = e.target.checked
    if (!isControlled) setInternalChecked(next)
    onDontShowChange?.(next)
  }

  // Spacing between the text block and the CTAs row.
  //  – With an icon present: 16px (Figma `gap-[16px]`)
  //  – Without an icon:      60px (Figma `gap-[60px]`)
  const ctasMargin = icon ? 'mt-[16px]' : 'mt-[60px]'

  // Spacing above the "Don't display..." checkbox.
  //  – With an icon: 16px
  //  – Without:      40px
  const dontShowMargin = icon ? 'mt-[16px]' : 'mt-[40px]'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={[
        'relative w-[732px] bg-white rounded-[10px]',
        'shadow-[0px_0px_20px_0px_rgba(0,0,0,0.24)]',
        // Symmetric horizontal padding so the 519px title/body block sits
        // truly centred in the 732px card. (The Figma file uses asymmetric
        // pl-[108px]/pr-[29px] because its X-button lives inside the same
        // flow — we render the X absolutely-positioned, so equal padding
        // is the visually-correct port.)
        'pt-[33px] px-[56px] pb-[56px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Close (×) button — top-right */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-[33px] right-[29px] size-[24px] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
      >
        <XIcon size={24} />
      </button>

      {/* Centred content column */}
      <div className="flex flex-col items-center">
        {/* Optional icon — sits above the text block with 16px gap */}
        {icon && (
          <div className="size-[56px] mb-[16px] flex items-center justify-center">
            {icon}
          </div>
        )}

        {/* Title + body block (519px wide).
            The body uses `whitespace-pre-wrap` so callers can use \n
            or blank lines inside the text. */}
        <div className="flex flex-col items-start gap-[24px] text-black">
          <p className="w-[519px] text-center font-demibold text-h4 leading-[21.9px]">
            {title}
          </p>
          {children !== undefined && children !== null && children !== '' && (
            <div className="w-[519px] text-sm font-regular leading-[18px] whitespace-pre-wrap">
              {children}
            </div>
          )}
        </div>

        {/* CTAs row — Cancel + primary CTA with arrow */}
        {showCancel && (
          <div className={`flex gap-[20px] items-start ${ctasMargin}`}>
            <button
              type="button"
              onClick={onCancel}
              className="bg-white border border-ocean rounded-[4px] px-[20px] py-[12px] text-sm-strong font-demibold text-ocean hover:bg-pear transition-colors"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="bg-emerald rounded-[4px] px-[20px] py-[12px] flex items-center gap-[16px] text-sm-strong font-demibold text-white hover:bg-leaf transition-colors"
            >
              {ctaLabel}
              <ArrowRightIcon size={16} />
            </button>
          </div>
        )}

        {/* "Don't display this message again" checkbox */}
        {showDontShowAgain && (
          <div className={`flex items-center gap-[8px] ${dontShowMargin}`}>
            <Checkbox
              checked={checked}
              onChange={handleCheckChange}
              ariaLabel={dontShowLabel}
            />
            <span className="text-xs-semi font-medium text-black leading-[14px]">
              {dontShowLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
