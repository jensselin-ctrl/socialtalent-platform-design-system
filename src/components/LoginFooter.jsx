/**
 * LoginFooter — Copyright footer for login / onboarding pages
 *
 * Figma node 4953-8620. 160px `LogoHorizontal` + a 12px Medium
 * copyright line. The current year is injected automatically so the
 * Figma "[current year]" placeholder is replaced at runtime.
 *
 * Props
 *   year      number — override the year shown in the copyright line.
 *                       Default: `new Date().getFullYear()`
 *   brand     string — brand name. Default: "socialtalent.com, inc."
 *   className string — applied to the outer wrapper
 *
 * Usage
 *   <LoginFooter />
 *   <LoginFooter year={2024} />
 */

import { LogoHorizontal } from '../Icons'

export default function LoginFooter({
  year = new Date().getFullYear(),
  brand = 'socialtalent.com, inc.',
  className = '',
}) {
  return (
    <footer
      className={[
        'inline-flex flex-col gap-[12px] items-start',
        className,
      ].filter(Boolean).join(' ')}
    >
      <LogoHorizontal width={160} />
      <p className="text-xs font-medium text-black leading-[14px] whitespace-nowrap">
        ©{year} {brand} All Rights Reserved.
      </p>
    </footer>
  )
}
