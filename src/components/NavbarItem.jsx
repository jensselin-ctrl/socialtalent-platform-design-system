/**
 * NavbarItem — Top navigation bar item
 *
 * Figma node 16008-10504 ("Nav bar first component"). Compact menu
 * row used inside the platform's top navigation bar. Three states
 * (default / hover / current) × two layout permutations (with or
 * without leading icon, optionally with a trailing dropdown chevron).
 *
 * States (all driven by CSS — hover via `hover:`, current via the
 * `current` prop):
 *   • default   transparent background, black label
 *   • hover     frost (#EBF5EB) background, black label
 *   • current   pear (#E2FFDC) background, ocean (#02271F) label
 *
 * Dropdown chevron behaviour (when `dropdown` is true):
 *   • default   chevron down
 *   • hover     chevron flips up (via `group-hover:`)
 *   • current   chevron up
 *
 * Props
 *   label       string        default: "Home"
 *   icon        ReactNode     default: <HomeIcon size={16} />  — 16px leading
 *                              icon. Pass `null` + `showIcon={false}` to hide.
 *   showIcon    boolean       default: true — suppress the leading icon slot
 *                              (matches the Figma `icon1={false}` variants).
 *   dropdown    boolean       default: false — render a trailing 16px chevron
 *   current     boolean       default: false — applies the pear/ocean
 *                              "current page" visuals
 *   onClick     function
 *   ariaLabel   string        defaults to `label`
 *   className   string
 *
 * Usage
 *   <NavbarItem label="Home" />
 *   <NavbarItem label="Home" current />
 *   <NavbarItem label="Me" dropdown />
 *   <NavbarItem label="Learn" showIcon={false} />
 *   <NavbarItem label="Me" icon={<UserIcon size={16} />} dropdown current />
 */

import { HomeIcon, DropdownArrowDownIcon } from '../Icons'

export default function NavbarItem({
  label = 'Home',
  icon,
  showIcon = true,
  dropdown = false,
  current = false,
  onClick,
  ariaLabel,
  className = '',
}) {
  // Resolved leading icon. `text-black` on the wrapper forces the icon's
  // `fill-current` to render in black (or ocean when `current`) rather
  // than inheriting a potentially-washed-out colour from the button.
  const resolvedIcon = icon ?? <HomeIcon size={16} />

  // Background: current wins (pear), otherwise transparent → frost on hover.
  const bgClasses = current
    ? 'bg-pear'
    : 'bg-transparent hover:bg-frost'

  // Text colour flips to ocean for "current", else stays black.
  const textColour = current ? 'text-ocean' : 'text-black'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      aria-current={current ? 'page' : undefined}
      className={[
        // `group` enables CSS group-hover targeting of the chevron flip.
        // Outer gap of 12px applies between the leading icon and the
        // label-group; when the icon is hidden the label-group is the
        // only child so the gap has no effect.
        'group inline-flex items-center gap-[12px]',
        'p-[8px] rounded-[6px]',
        'transition-colors',
        bgClasses,
        className,
      ].filter(Boolean).join(' ')}
    >
      {showIcon && (
        <span className={`shrink-0 size-[16px] flex items-center justify-center ${textColour}`}>
          {resolvedIcon}
        </span>
      )}

      {/* Label + chevron live in their own flex with `gap-[4px]` so the
          chevron sits tight against the label (Figma spec) rather than
          inheriting the outer 12px icon-gap. */}
      <span className="inline-flex items-center gap-[4px]">
        <span
          className={[
            'text-sm-strong font-demibold leading-[18px] whitespace-nowrap',
            textColour,
          ].join(' ')}
        >
          {label}
        </span>

        {dropdown && (
          // Single 12px chevron rendered inline — no 16px wrapper
          // frame, so the visual gap to the label is just the 4px
          // flex gap + the SVG's own whitespace (~1.5px in the 60×60
          // viewBox), matching Figma's ~6px visible gap.
          // Flipped to up by rotating 180° when hovered or current.
          <DropdownArrowDownIcon
            size={12}
            className={[
              'shrink-0 transition-transform',
              textColour,
              current ? 'rotate-180' : 'group-hover:rotate-180',
            ].join(' ')}
          />
        )}
      </span>
    </button>
  )
}
