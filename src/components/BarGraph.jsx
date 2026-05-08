import Tooltip from './Tooltip'

const TYPE_GRADIENTS = {
  hiringCriteria:  'linear-gradient(112.08deg, #147D5C 0%, #02271F 100%)',
  riskyInterviews: 'linear-gradient(112.08deg, #124035 0%, #97F881 100%)',
  candidateTalk:   'linear-gradient(112.08deg, #6B9F83 0%, #97F881 100%)',
}

const Y_LABELS = [100, 75, 50, 25, 0]
const MAX_BARS = 12

export default function BarGraph({
  type = 'hiringCriteria',
  bars = [],
  className = '',
}) {
  const gradient = TYPE_GRADIENTS[type] ?? TYPE_GRADIENTS.hiringCriteria
  const limited = bars.slice(0, MAX_BARS)

  return (
    <div className={`relative w-[1216px] h-[222px] ${className}`}>
      {/* Y-axis labels + horizontal gridlines (5 rows, justify-between).
          Container 201px tall covers chart_y 6 → 207. The label centres land
          on chart_y 13 (100%), 67, 113, 161, 200 (0%). The 0% solid line is
          where every bar terminates. */}
      <div className="absolute top-[6px] bottom-[15px] left-0 right-0 flex flex-col justify-between pointer-events-none">
        {Y_LABELS.map((y) => (
          <div key={y} className="flex gap-[8px] items-center">
            <span className="w-[32px] text-[10px] font-medium text-ocean leading-[14px] text-right">
              {y}%
            </span>
            {/* Skip the gridline at the 0 baseline — the solid ocean
                L-axis below carries that line instead. */}
            {y !== 0 && (
              <div className="flex-1 border-t border-dashed border-moss" />
            )}
          </div>
        ))}
      </div>

      {/* Plot + X-axis labels. top:13 lines up the column with the 100% gridline;
          the 187px plot column reaches the 0% gridline (chart_y 200), then 8px
          gap + 14px label keeps the cell at exactly 209px (13 + 209 = 222).
          Each cell is 120px wide (matches the X-axis label width); flex
          justify-between distributes them so bar centres line up with the
          Figma 9.38%/20.89%/… insets. */}
      <div className="absolute top-[13px] bottom-0 left-[6.74%] right-[2.88%] flex justify-between">
        {limited.map((bar, i) => {
          const value = Math.max(0, Math.min(100, Number(bar.value) || 0))
          return (
            // hover:z-20 lifts the entire cell above its siblings so the
            // hovered bar's tooltip floats over neighbouring bars/columns
            // instead of being occluded by them. Each cell is a stacking
            // context (positioned + z-auto), so without this lift, later
            // cells in DOM order paint on top of the previous cell's
            // tooltip.
            <div
              key={i}
              className="relative flex flex-col items-center w-[120px] hover:z-20"
            >
              {/* Plot column — 187px (100% gridline → 0% gridline) */}
              <div className="relative w-full h-[187px]">
                {/* Vertical dashed gridline through the cell centre */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-moss" />
                {/* Bar — anchored to the 0% line, height = value% of 187px */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[56px] rounded-tl-[6px] rounded-tr-[6px] group cursor-default"
                  style={{ height: `${value}%`, backgroundImage: gradient }}
                  role={bar.tooltip ? 'button' : undefined}
                  aria-label={bar.tooltip ? `${bar.label}: ${value}%` : undefined}
                >
                  {bar.tooltip && (
                    <div
                      className="
                        absolute left-1/2 -translate-x-1/2
                        bottom-[calc(100%-6px)]
                        opacity-0 group-hover:opacity-100 transition-opacity
                        pointer-events-none
                      "
                    >
                      <Tooltip text={bar.tooltip} size="Big" align="Center" />
                    </div>
                  )}
                </div>
              </div>
              {/* 8px gap between plot column and X-axis label (matches Figma) */}
              <div className="h-[8px] shrink-0" />
              {/* X-axis label */}
              <p className="w-[120px] text-[10px] font-demibold text-ocean leading-[14px] text-center">
                {bar.label}
              </p>
            </div>
          )
        })}
      </div>

      {/* L-shaped solid axes — left vertical + bottom horizontal in
          ocean. Drawn AFTER the bars so the solid lines paint over
          them (matches Figma's `Vector2` overlay). Left edge x=40 lines
          up with where the dashed gridlines start; bottom edge sits on
          the 0% gridline at y=200. */}
      <div
        className="absolute border-l border-b border-ocean pointer-events-none"
        style={{ left: 40, right: 0, top: 13, height: 187 }}
      />
    </div>
  )
}
