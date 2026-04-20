/**
 * CalendarHeader — Calendar top bar: prev arrow + Month/Year triggers + next arrow
 *
 * Assembles CalendarMonthButton + CalendarYearButton between two 44px round
 * filled arrow buttons (RoundFilledButton size=44). Matches Figma node
 * 6825-17329 with three states:
 *   • default    — both arrows visible
 *   • beginning  — left arrow hidden (kept in layout via opacity-0)
 *   • end        — right arrow hidden (kept in layout via opacity-0)
 *
 * Props:
 *   month          string   — month label, e.g. "January"
 *   year           string|number — year label, e.g. "2024"
 *   monthActive    boolean  — lime border on month trigger (picker open)
 *   yearActive     boolean  — lime border on year trigger (picker open)
 *   onMonthClick   function — month trigger click handler
 *   onYearClick    function — year trigger click handler
 *   onPrev         function — previous arrow click
 *   onNext         function — next arrow click
 *   state          'default' | 'beginning' | 'end'  default: 'default'
 *   className      string
 *
 * Notes:
 *   The `state` prop mirrors the Figma component's variants. "beginning"
 *   hides the left arrow (useful when min month/year reached) and "end"
 *   hides the right arrow. Arrows remain in the layout via `opacity-0`
 *   so the header row stays the same width.
 */

import CalendarMonthButton from './CalendarMonthButton'
import CalendarYearButton from './CalendarYearButton'
import RoundFilledButton from './RoundFilledButton'

export default function CalendarHeader({
  month = 'January',
  year = '2024',
  monthActive = false,
  yearActive = false,
  onMonthClick,
  onYearClick,
  onPrev,
  onNext,
  state = 'default',
  className = '',
  children, // optional: dropdown panels rendered inside the Month/Year wrapper
}) {
  const isBeginning = state === 'beginning'
  const isEnd = state === 'end'

  return (
    <div
      className={[
        // Figma: 378px wide row, arrows anchored to edges, Month/Year group centred
        'flex items-center justify-between w-[378px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <RoundFilledButton
        type="moveLeft"
        size={44}
        ariaLabel="Previous"
        onClick={onPrev}
        className={isBeginning ? 'opacity-0 pointer-events-none' : ''}
      />

      <div className="relative flex gap-[2px] items-start">
        <CalendarMonthButton
          month={month}
          active={monthActive}
          onClick={onMonthClick}
        />
        <CalendarYearButton
          year={String(year)}
          active={yearActive}
          onClick={onYearClick}
        />
        {children}
      </div>

      <RoundFilledButton
        type="moveRight"
        size={44}
        ariaLabel="Next"
        onClick={onNext}
        className={isEnd ? 'opacity-0 pointer-events-none' : ''}
      />
    </div>
  )
}
