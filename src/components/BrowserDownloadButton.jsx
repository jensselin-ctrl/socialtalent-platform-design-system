/**
 * BrowserDownloadButton — Icon row button with a right-side action icon
 *
 * Primarily used on browser-compatibility screens to prompt users to download
 * a supported browser, but the left icon and right icon are both flexible so
 * this component can be repurposed anywhere a similar layout is needed —
 * e.g. "Sign in with Google" / "Continue with Microsoft" on a login page
 * (swap the left icon for GoogleLogo / MicrosoftLogo and the rightIcon for
 * ArrowRightIcon or similar).
 *
 * Props:
 *   label     string  — e.g. "Download Firefox", "Sign in with Google"   default: 'Download'
 *   icon      JSX     — left logo/icon at 24px, e.g. <FirefoxLogo size={24} />, <GoogleLogo size={24} />
 *   onClick   function
 *   className string  — use to set width (e.g. 'w-[258px]')
 */

import { DownloadIcon } from '../Icons'

export default function BrowserDownloadButton({ label = 'Download', icon, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-between px-[20px] py-[16px] border border-black rounded-[5px] bg-white hover:bg-frost transition-colors ${className}`}
    >
      {/* Left: optional browser logo + label */}
      <div className={`flex items-center shrink-0 ${icon ? 'gap-[20px]' : ''}`}>
        {icon}
        <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
          {label}
        </span>
      </div>

      {/* Right: download icon */}
      <DownloadIcon size={24} />
    </button>
  )
}
