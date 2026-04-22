/**
 * LoginSignupPanel — Marketing panel for the login / sign-up split layout
 *
 * Figma node 5755-26317 ("Login signup right side"). The 817×900
 * panel that sits on the right of the login / sign-up page.
 * Composes the animated `OnboardingBackground` with a top block
 * (brand / heading + `LanguageSelector`) and an optional bottom
 * "SocialTalent on the go!" mobile-app download section with
 * App Store + Google Play badges.
 *
 * Figma ships two `type` permutations — **Normal** (emerald heading
 * line) and **Accenture** (co-brand logo + description) — each with
 * or without the mobile badges section and with the language
 * selector open or closed. Because all of those are parent-state
 * driven, this component is a single slot-based shell rather than a
 * `variant` enum:
 *
 *   • Supply `heading` for the Normal variant
 *   • Supply `brand` (+ optional `brandSubtitle` + `description`) for
 *     the co-brand variant
 *   • Supply `language` with a `<LanguageSelector />` instance
 *   • Set `showAppBadges` to render the mobile-app row
 *
 * Atomic composition — reuses `OnboardingBackground`, `LanguageSelector`,
 * `AppStoreLogo`, `GooglePlayLogo`. No inline gradient, no duplicated
 * language dropdown.
 *
 * Props
 *   heading          string     — main heading (Normal variant)
 *   brand            ReactNode  — co-brand logo (Accenture-style variant)
 *   brandSubtitle    string     — small line under the brand logo
 *                                   (e.g. "On the SocialTalent platform")
 *   description      string     — body paragraph shown below the
 *                                   brand block (co-brand variant only)
 *   language         ReactNode  — typically `<LanguageSelector />`
 *   showAppBadges    boolean    — render the mobile-app section.
 *                                   Default `true`.
 *   appHeading       string     — default "SocialTalent on the go!"
 *   appDescription   string     — default copy under the heading
 *   onAppStoreClick  function   — App Store badge click handler
 *   onGooglePlayClick function  — Google Play badge click handler
 *   animated         boolean    — use `OnboardingBackground` (animated)
 *                                   vs plain `bg-gradient-8` (static).
 *                                   Default `true`.
 *   width            number     — panel width in px. Default 817
 *   height           number     — panel height in px. Default 900
 *   className        string
 *
 * Usage
 *   // Normal
 *   <LoginSignupPanel
 *     heading="Enabling hiring excellence!"
 *     language={<LanguageSelector value={lang} onChange={setLang} />}
 *   />
 *
 *   // Co-brand
 *   <LoginSignupPanel
 *     brand={<AccentureLogoSvg width={302} />}
 *     brandSubtitle="On the SocialTalent platform"
 *     description="Welcome to our interview training program…"
 *     language={<LanguageSelector value={lang} onChange={setLang} />}
 *   />
 */

import { AppStoreLogo, GooglePlayLogo } from '../Icons'
import OnboardingBackground from './OnboardingBackground'

function AppBadgesRow({
  heading = 'SocialTalent on the go!',
  description = 'The SocialTalent app makes reaching your learning goals even easier!',
  onAppStoreClick,
  onGooglePlayClick,
}) {
  return (
    <div className="flex flex-col gap-[24px] items-center">
      <div className="flex flex-col gap-[2px] items-center text-center">
        <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
          {heading}
        </p>
        <p className="text-sm font-regular text-black leading-[18px] whitespace-nowrap">
          {description}
        </p>
      </div>
      <div className="flex items-start justify-center gap-[24px]">
        <button
          type="button"
          aria-label="Download on the App Store"
          onClick={onAppStoreClick}
          className="transition-opacity hover:opacity-85"
        >
          <AppStoreLogo width={142} />
        </button>
        <button
          type="button"
          aria-label="Get it on Google Play"
          onClick={onGooglePlayClick}
          className="transition-opacity hover:opacity-85"
        >
          <GooglePlayLogo width={138} />
        </button>
      </div>
    </div>
  )
}

export default function LoginSignupPanel({
  heading,
  brand,
  brandSubtitle,
  description,
  language,
  showAppBadges = true,
  appHeading,
  appDescription,
  onAppStoreClick,
  onGooglePlayClick,
  animated = true,
  width = 817,
  height = 900,
  className = '',
}) {
  const hasBrand = Boolean(brand)

  // Content: top block (brand/heading + language) and bottom block
  // (app-badges). `justify-between` anchors them to the top and
  // bottom of the 900px panel with room to breathe.
  const content = (
    <div className="h-full w-full flex flex-col items-center justify-between pt-[154px] pb-[48px] px-[109px]">
      {/* Top block — heading OR brand column, then language */}
      <div className={`w-full flex flex-col items-center ${hasBrand ? 'gap-[42px]' : 'gap-[40px]'}`}>
        {hasBrand ? (
          <>
            <div className="flex flex-col items-center gap-[12px]">
              {brand}
              {brandSubtitle && (
                <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
                  {brandSubtitle}
                </p>
              )}
            </div>
            {description && (
              <p className="text-accent font-medium text-black leading-[20px] text-justify w-full">
                {description}
              </p>
            )}
          </>
        ) : (
          heading && (
            <h1 className="text-h2 font-demibold text-black leading-[48px] text-center w-full">
              {heading}
            </h1>
          )
        )}
        {language}
      </div>

      {/* Bottom block — mobile-app row */}
      {showAppBadges && (
        <AppBadgesRow
          heading={appHeading}
          description={appDescription}
          onAppStoreClick={onAppStoreClick}
          onGooglePlayClick={onGooglePlayClick}
        />
      )}
    </div>
  )

  const sizingStyle = { width: `${width}px`, height: `${height}px` }

  if (animated) {
    // Compose with OnboardingBackground — forwarded className gets
    // the sizing; inline style applied via a wrapping div so we
    // stay within OnboardingBackground's existing API.
    return (
      <div style={sizingStyle} className={className}>
        <OnboardingBackground className="w-full h-full">
          {content}
        </OnboardingBackground>
      </div>
    )
  }

  // Static gradient fallback — no animation. Useful for print /
  // PDF exports or reduced-motion contexts the consumer can opt into.
  return (
    <div
      className={`relative overflow-hidden bg-gradient-8 ${className}`.trim()}
      style={sizingStyle}
    >
      {content}
    </div>
  )
}
