/**
 * LeaderboardBlock — leaderboard entry row
 *
 * Figma node 1719-2533 ("Leaderboard block"). 60px-tall row showing a
 * single person's rank · name · points · trend. 12 Figma variants =
 * 4 types × 3 states.
 *
 * Types (different left-cluster layout):
 *   - 'home'        → 27px rank circle + 154px wrapping name column
 *                     (used in the Home-page leaderboard widget where
 *                     space is tight, so long names wrap to 2 lines)
 *   - 'fullBoard'   → 411px wide, 27px rank circle + nowrap name,
 *                     `justify-between` so the points cluster sits
 *                     flush to the right edge
 *   - 'myProgress'  → 27px rank circle + 231px nowrap name (fixed
 *                     left column for vertical alignment when stacked)
 *   - 'emailReport' → no circle; bold 44px-wide standalone rank +
 *                     263px Regular-weight name (no DemiBold) for
 *                     email-rendered leaderboards
 *
 * State (drives border colour, rank colour, and trend indicator):
 *   - 'up'      → emerald border / rank · `ArrowUpIcon` 16px emerald
 *   - 'down'    → stop border / rank   · `ArrowDownIcon` 16px stop
 *   - 'neutral' → black border / rank  · 16px `bg-black-10` filled
 *                 disc (no arrow)
 *
 * Props:
 *   type         'home' | 'fullBoard' | 'myProgress' | 'emailReport'
 *                                            default: 'home'
 *   state        'up' | 'down' | 'neutral'   default: 'up'
 *   rank         number | string             default: 1
 *   name         string                      default: 'Annabel Ferdinand'
 *   points       number                      default: 298
 *   pointsLabel  string                      default: 'Pts'
 *   className    string
 */

import { ArrowUpIcon, ArrowDownIcon } from '../Icons'

const STATE_BORDER = {
  up: 'border-emerald',
  down: 'border-stop',
  neutral: 'border-black',
}

const STATE_TEXT = {
  up: 'text-emerald',
  down: 'text-stop',
  neutral: 'text-black',
}

function TrendIndicator({ state }) {
  // wrap() sets `style.color = 'currentColor'` inline on the SVG, so a
  // className on the icon itself is overridden by the inline style.
  // Apply the colour token on a wrapping span so `currentColor`
  // resolves through inheritance.
  if (state === 'up') {
    return (
      <span className={['inline-flex', STATE_TEXT.up].join(' ')}>
        <ArrowUpIcon size={16} />
      </span>
    )
  }
  if (state === 'down') {
    return (
      <span className={['inline-flex', STATE_TEXT.down].join(' ')}>
        <ArrowDownIcon size={16} />
      </span>
    )
  }
  // Neutral — 16px filled `black-10` disc per Figma asset
  return <span className="size-[16px] rounded-full bg-black-10 inline-block" aria-hidden="true" />
}

function RankCircle({ rank, state }) {
  return (
    <span
      className={[
        'size-[27px] rounded-full border flex items-center justify-center shrink-0',
        STATE_BORDER[state],
      ].join(' ')}
    >
      <span className={['text-sm-strong font-demibold leading-[18px]', STATE_TEXT[state]].join(' ')}>
        {rank}
      </span>
    </span>
  )
}

export default function LeaderboardBlock({
  type = 'home',
  state = 'up',
  rank = 1,
  name = 'Annabel Ferdinand',
  points = 298,
  pointsLabel = 'Pts',
  className = '',
}) {
  const isFullBoard = type === 'fullBoard'
  const isHome = type === 'home'
  const isEmailReport = type === 'emailReport'
  const isMyProgress = type === 'myProgress'

  return (
    <div
      className={[
        'h-[60px] flex items-center px-[16px] py-[12px] rounded-[5px] border',
        isFullBoard ? 'w-[411px] justify-between' : 'gap-[8px]',
        STATE_BORDER[state],
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Left cluster — rank + name */}
      <div
        className={[
          'flex items-center gap-[12px] shrink-0',
          isMyProgress ? 'w-[270px]' : '',
        ].filter(Boolean).join(' ')}
      >
        {isEmailReport ? (
          <span
            className={[
              'w-[44px] text-h4 font-demibold text-center',
              STATE_TEXT[state],
            ].join(' ')}
          >
            {rank}
          </span>
        ) : (
          <RankCircle rank={rank} state={state} />
        )}

        {isHome ? (
          (() => {
            // Home variant always splits the name onto two lines
            // (Figma explicitly stacks two <p> tags rather than relying
            // on natural wrapping at 154px).
            const idx = name.indexOf(' ')
            const first = idx >= 0 ? name.slice(0, idx) : name
            const last = idx >= 0 ? name.slice(idx + 1) : ''
            return (
              <div className="w-[154px] text-sm-strong font-demibold text-black">
                <p className="leading-[18px]">{first}</p>
                {last && <p className="leading-[18px]">{last}</p>}
              </div>
            )
          })()
        ) : isMyProgress ? (
          <p className="w-[231px] text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
            {name}
          </p>
        ) : isEmailReport ? (
          <p className="w-[263px] text-sm font-regular text-black leading-[18px]">
            {name}
          </p>
        ) : (
          <p className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
            {name}
          </p>
        )}
      </div>

      {/* Right cluster — points + trend indicator */}
      <div className="flex gap-[8px] items-start shrink-0">
        <p
          className="font-medium text-[12px] leading-[14.6px] text-black text-right whitespace-nowrap"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          {points} {pointsLabel}
        </p>
        <TrendIndicator state={state} />
      </div>
    </div>
  )
}
