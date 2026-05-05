/**
 * BrowserDownloadButton — Icon row button with optional left + right slots
 *
 * Figma node 7233-8732. Flexible 4-permutation button:
 *   • leading logo + trailing download icon     (default)
 *   • no leading logo  + trailing download icon
 *   • leading logo + no trailing icon
 *   • no leading logo + no trailing icon
 *
 * When to use
 *   • Browser-compatibility prompts ("Download Firefox", "Download
 *     Chrome", etc.)
 *   • File download buttons (CSVs, reports, user-generated exports)
 *   • Third-party identity sign-in ("Sign in with Google",
 *     "Continue with Microsoft", SSO flows)
 *
 * When NOT to use
 *   • **Never use as a normal CTA.** This is not a general-purpose
 *     primary / secondary action button — always use `Button` for
 *     Save, Apply, Submit, Delete, etc.
 *   • Do not use for navigation ("View details", "Open page") —
 *     use `Button` or a styled `<a>` instead.
 *
 * The component's visual identity (outlined row, logo on left,
 * supporting icon on right) signals a specific contract: "this
 * triggers a download or connects an external account". Using it
 * for regular CTAs dilutes that signal.
 *
 * Width rules (matches Figma):
 *   • both logo + rightIcon → fixed `w-[258px]` with `justify-between`
 *   • rightIcon only        → fixed `w-[214px]` with `justify-between`
 *   • logo only / no icons  → content-width (no fixed width, items
 *                              hug the label with the left gap)
 *
 * A `className` override still wins over the defaults — pass a
 * `w-*` class to force a custom width when the fixed Figma widths
 * don't fit your layout.
 *
 * Props
 *   label      string   — e.g. "Download Firefox", "Sign in with Google"
 *                          Default: "Download"
 *   icon       JSX      — leading 24px logo/icon. Pass `null` for the
 *                          no-logo variants.
 *   rightIcon  JSX      — trailing 24px icon. Pass `null` to hide.
 *                          Default: `<DownloadIcon size={24} />`
 *   onClick    function
 *   className  string   — overrides the Figma fixed width
 *
 * Usage
 *   <BrowserDownloadButton label="Download Firefox" icon={<FirefoxLogo size={24} />} />
 *   <BrowserDownloadButton label="Download Firefox" />                 // no logo
 *   <BrowserDownloadButton label="Download Firefox" rightIcon={null} />// no download icon
 *   <BrowserDownloadButton label="Sign in with Google" icon={<GoogleLogo size={24} />} rightIcon={<ArrowRightIcon size={24} />} />
 */

import { DownloadIcon } from '../Icons'

const DEFAULT_RIGHT_ICON = <DownloadIcon size={24} />

export default function BrowserDownloadButton({
  label = 'Download',
  icon,
  rightIcon = DEFAULT_RIGHT_ICON,
  onClick,
  darkMode = false,
  className = '',
}) {
  const hasLeading = Boolean(icon)
  const hasTrailing = Boolean(rightIcon)

  // Figma fixed widths only apply when a trailing icon is present —
  // that's what drives the `justify-between` spacing. If the caller
  // supplies their own `w-*` class, it wins via className.
  const hasWidthOverride = /(?:^|\s)w-/.test(className)
  const widthClass = hasWidthOverride
    ? ''
    : hasTrailing
      ? (hasLeading ? 'w-[258px]' : 'w-[214px]')
      : ''

  // Dark-mode swap (Figma node 16987-38867 "Continue with Microsoft"
  // sign-in for the dark interview-assistant theme). The shape stays
  // the same — only the colour palette flips:
  //   border-black     → border-black-25
  //   bg-white         → bg-transparent
  //   hover:bg-frost   → hover:bg-ocean
  //   text-black       → text-white
  // Stroke uses ring-inset so it doesn't add to layout height.
  const surfaceClasses = darkMode
    ? 'ring-black-25 bg-transparent hover:bg-ocean'
    : 'ring-black bg-white hover:bg-frost'
  const labelClass = darkMode ? 'text-white' : 'text-black'

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex items-center px-[20px] py-[16px]',
        'ring-1 ring-inset rounded-[5px] transition-colors',
        surfaceClasses,
        // Only justify-between when a trailing icon exists; otherwise
        // the button hugs its content (leading gap handles spacing).
        hasTrailing ? 'justify-between' : '',
        widthClass,
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Leading slot — logo + label */}
      <span className={['flex items-center shrink-0', hasLeading ? 'gap-[20px]' : ''].filter(Boolean).join(' ')}>
        {icon}
        <span className={`text-sm-strong font-demibold leading-[18px] whitespace-nowrap ${labelClass}`}>
          {label}
        </span>
      </span>

      {/* Trailing slot — download icon by default, or any icon via
          `rightIcon`. Pass `rightIcon={null}` to hide entirely. */}
      {hasTrailing && rightIcon}
    </button>
  )
}
