/**
 * Message — Status / notification banner card
 *
 * Toast-style banner used for confirmations, warnings, errors, and
 * information messages (Figma node 755-1477 — "Popup Message").
 *
 * Four colour variants driven by `type`:
 *   • "success"       → emerald border + green circle check icon
 *   • "info"          → link (blue) border + blue info icon
 *   • "warning"       → warning (orange) border + orange triangle icon
 *   • "error"         → stop (red) border + red triangle icon
 *
 * Three trailing-action variants driven by `action`:
 *   • "none"          → just title + body (default)
 *   • "moreInfo"      → underlined "More info" link on the right
 *   • "undo"          → outlined CTA button on the right (e.g. "Undo changes",
 *                       "Retry again") with a small reset icon
 *
 * Title is `text-h3` (24/29.3 DemiBold). Body is 16/20 Medium. Card has the
 * "Drop 1" shadow (`0 0 10px rgba(29,29,27,0.13)`), `rounded-[10px]`, and a
 * coloured 1px border matching the type.
 *
 * Props
 *   type         "success" | "info" | "warning" | "error"   default: "success"
 *   title        string                                       default: derived from type
 *   children     ReactNode  — body message text
 *   action       "none" | "moreInfo" | "undo"                 default: "none"
 *   href         string  — destination for "moreInfo" link (default "#")
 *   actionLabel  string  — label for the "undo" CTA button (default "Undo changes")
 *   onAction     function — called when the "undo" CTA is clicked
 *   onClose      function — called when the X is clicked
 *   className    string
 *
 * Usage
 *   <Message type="success">Your changes have been saved.</Message>
 *   <Message type="error" action="moreInfo" href="/help">Something went wrong.</Message>
 *   <Message type="success" action="undo" actionLabel="Undo changes" onAction={undo}>
 *     Item deleted.
 *   </Message>
 */

import { ChecklistCircleIcon, InfoFilledIcon, WarningIcon, XIcon, ResetIcon } from '../Icons'

const DEFAULT_TITLES = {
  success: 'Success!',
  info: 'Information!',
  warning: 'Information!',
  error: 'Notification!',
}

const BORDER_BY_TYPE = {
  success: 'border-emerald',
  info: 'border-link',
  warning: 'border-warning',
  error: 'border-stop',
}

/**
 * Status icon swatch — 40×40 with the type's signature shape and colour.
 * Reuses the design-system icons and recolours their inner shapes via
 * Tailwind arbitrary variants so we don't ship a parallel icon set.
 */
function StatusIcon({ type }) {
  const common = 'shrink-0'
  if (type === 'success') {
    // Emerald circle, white check.
    return (
      <ChecklistCircleIcon
        size={40}
        className={`${common} [&_circle]:fill-emerald`}
      />
    )
  }
  if (type === 'info') {
    // Blue circle, white "i".
    return (
      <InfoFilledIcon
        size={40}
        className={`${common} [&_circle]:fill-link`}
      />
    )
  }
  // warning + error use the same triangle shape, different fill.
  // WarningIcon's triangle outline path is the first <path> in the SVG;
  // recolour just that path to keep the white "!" intact.
  // (Full class strings — Tailwind can't see dynamic concatenations.)
  const triangleClass =
    type === 'error'
      ? '[&_path:first-child]:fill-stop'
      : '[&_path:first-child]:fill-warning'
  return (
    <WarningIcon
      size={40}
      className={`${common} ${triangleClass}`}
    />
  )
}

export default function Message({
  type = 'success',
  title,
  children,
  action = 'none',
  href = '#',
  actionLabel = 'Undo changes',
  onAction,
  onClose,
  className = '',
}) {
  const resolvedTitle = title ?? DEFAULT_TITLES[type] ?? ''
  const borderClass = BORDER_BY_TYPE[type] ?? 'border-emerald'

  // Text block width — kept compact and consistent across variants so all
  // banners share roughly the same overall card width regardless of which
  // trailing action is rendered.
  //  – "undo"     → 321px (button takes more room)
  //  – otherwise  → 388px
  const textWidth = action === 'undo' ? 'w-[321px]' : 'w-[388px]'

  return (
    <div
      role={type === 'error' || type === 'warning' ? 'alert' : 'status'}
      className={[
        'flex items-center justify-between gap-[40px]',
        'w-[748px]',
        'bg-white rounded-[10px] border',
        borderClass,
        'shadow-[0px_0px_10px_0px_rgba(29,29,27,0.13)]',
        'px-[60px] py-[32px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Icon + text + (optional) trailing action share a row with a
          consistent 32px gap (Figma `gap-[32px]`). */}
      <div className="flex items-center gap-[32px]">
        <StatusIcon type={type} />
        <div className={`flex flex-col gap-[4px] items-start text-black ${textWidth}`}>
          <p className="font-demibold text-h3 leading-[29.3px] w-full">
            {resolvedTitle}
          </p>
          {children !== undefined && children !== null && children !== '' && (
            <p className="font-medium text-accent leading-[20px] w-full">
              {children}
            </p>
          )}
        </div>

        {action === 'moreInfo' && (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="font-demibold text-accent leading-[20px] text-black underline decoration-solid whitespace-nowrap"
          >
            More info
          </a>
        )}

        {action === 'undo' && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center justify-center gap-[12px] bg-white border border-ocean rounded-[4px] px-[16px] py-[8px] text-xs-strong font-demibold text-ocean hover:bg-pear transition-colors whitespace-nowrap"
          >
            {actionLabel}
            {/* The Figma asset uses a horizontally-mirrored reset glyph.
                Mirroring `ResetIcon` matches the spec at 12px. */}
            <ResetIcon size={12} className="-scale-x-100" />
          </button>
        )}
      </div>

      {/* Close (×) button — always present, on the far right of the card */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="size-[24px] flex items-center justify-center text-black hover:opacity-70 transition-opacity"
      >
        <XIcon size={24} />
      </button>
    </div>
  )
}
