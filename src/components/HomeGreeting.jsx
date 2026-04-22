/**
 * HomeGreeting — Home-page greeting header (Figma "HeaderHome", node 15699-3762)
 *
 * Two stacked lines:
 *   1. 12px Medium date caption (e.g. "Monday 15 March")
 *   2. 40px DemiBold greeting ("Good morning/afternoon/night, {name}") with a
 *      trailing 40px smiley face icon.
 *
 * Three Figma variants are resolved automatically from the current hour,
 * matching the Figma time bands:
 *   - "morning"   → 05:01 – 12:00
 *   - "afternoon" → 12:01 – 21:00
 *   - "night"     → 21:01 – 05:00
 *
 * Consumers can override the greeting, date, or icon explicitly.
 *
 * Props:
 *   name        string   — name shown in the greeting                 default: ""
 *   timeOfDay   "auto" | "morning" | "afternoon" | "night"            default: "auto"
 *   date        Date \| string  — when a Date, formatted as "Weekday DD Month"
 *                                  in `locale`; pass a pre-formatted string to
 *                                  bypass formatting                   default: new Date()
 *   locale      string   — BCP-47 tag used for date formatting        default: "en-GB"
 *   greeting    string   — overrides the computed greeting line
 *   icon        ReactNode — overrides the trailing 40px face icon
 *   className   string
 */

import { FaceHappyIcon } from '../Icons'

function resolveTimeOfDay(mode) {
  if (mode && mode !== 'auto') return mode
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'morning'
  if (h >= 12 && h < 21) return 'afternoon'
  return 'night'
}

const GREETINGS = {
  morning: 'Good morning',
  afternoon: 'Good afternoon',
  night: 'Good night',
}

function formatDate(value, locale) {
  if (typeof value === 'string') return value
  const d = value instanceof Date ? value : new Date()
  const weekday = d.toLocaleDateString(locale, { weekday: 'long' })
  const day = d.toLocaleDateString(locale, { day: 'numeric' })
  const month = d.toLocaleDateString(locale, { month: 'long' })
  return `${weekday} ${day} ${month}`
}

export default function HomeGreeting({
  name = '',
  timeOfDay = 'auto',
  date = new Date(),
  locale = 'en-GB',
  greeting,
  icon,
  className = '',
}) {
  const tod = resolveTimeOfDay(timeOfDay)
  const greetingLine = greeting ?? `${GREETINGS[tod]}${name ? `, ${name}` : ''}`
  const dateLine = formatDate(date, locale)
  const resolvedIcon = icon ?? <FaceHappyIcon size={40} />

  return (
    <div className={`inline-flex flex-col gap-[2px] ${className}`}>
      <p className="text-xs-semi font-medium leading-[14px] text-black whitespace-nowrap">
        {dateLine}
      </p>
      <div className="flex items-center gap-[20px]">
        <h1 className="text-h2 font-demibold leading-[48px] text-black whitespace-nowrap">
          {greetingLine}
        </h1>
        <span className="inline-flex size-[40px] text-black shrink-0" aria-hidden="true">
          {resolvedIcon}
        </span>
      </div>
    </div>
  )
}
