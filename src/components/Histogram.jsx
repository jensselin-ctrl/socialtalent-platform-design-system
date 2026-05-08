import Tooltip from './Tooltip'

const TYPE_GRADIENTS = {
  hiringCriteria:  'linear-gradient(112.08deg, #147D5C 0%, #02271F 100%)',
  riskyInterviews: 'linear-gradient(112.08deg, #124035 0%, #97F881 100%)',
  candidateTalk:   'linear-gradient(112.08deg, #6B9F83 0%, #97F881 100%)',
}

export default function Histogram({
  type = 'hiringCriteria',
  bars = [],
  yMax = 300,
  yLabels = [300, 225, 150, 75, 0],
  yAxisTitle = 'Number of interviews',
  xAxisTitle = 'Coverage rate',
  cellWidth,
  barWidth,
  className = '',
}) {
  const gradient = TYPE_GRADIENTS[type] ?? TYPE_GRADIENTS.hiringCriteria

  // Figma defaults: 5-bin charts use 200px cells × 160px bars (close-set
  // chunky bars). 6-bin charts use 120px cells × 120px bars (full-cell-width
  // bars with wider gaps). Callers can override either via props.
  const resolvedCellWidth = cellWidth ?? (bars.length <= 5 ? 200 : 120)
  const resolvedBarWidth = barWidth ?? (bars.length <= 5 ? 160 : resolvedCellWidth)

  return (
    <div
      className={`flex flex-col gap-[24px] items-center ${className}`}
    >
      {/* Top row: rotated Y-axis title + chart */}
      <div className="flex gap-[16px] items-center">
        {/* Y-axis title (rotated 90° CCW) — 14×113 box per Figma */}
        <div className="flex h-[113px] items-center justify-center w-[14px] shrink-0">
          <div className="-rotate-90 flex-none">
            <p className="text-[12px] leading-[14px] text-black text-center whitespace-nowrap">
              {yAxisTitle}
            </p>
          </div>
        </div>

        {/* Chart — 1186×222 (note: 1186, not 1216 like BarGraph) */}
        <div className="relative w-[1186px] h-[222px] shrink-0">
          {/* Y-axis labels + horizontal gridlines (5 rows). Solid bottom line
              marks the 0 baseline; everything above is dashed. */}
          <div className="absolute top-[6px] bottom-[15px] left-0 right-0 flex flex-col justify-between pointer-events-none">
            {yLabels.map((y, i) => {
              const isBottom = i === yLabels.length - 1
              return (
                <div key={i} className="flex gap-[8px] items-center">
                  <span className="w-[32px] text-[10px] font-medium text-ocean leading-[14px] text-right">
                    {y}
                  </span>
                  {/* Skip the gridline at the 0 baseline — the solid
                      ocean L-axis below carries that line instead. */}
                  {!isBottom && (
                    <div className="flex-1 border-t border-dashed border-moss" />
                  )}
                </div>
              )
            })}
          </div>

          {/* Plot area — bins distributed via flex justify-between, each
              cell holds the vertical gridline + bar + bin label. */}
          <div className="absolute top-[13px] bottom-0 left-[6.41%] right-[3.21%] flex justify-between">
            {bars.map((bar, i) => {
              const raw = Number(bar.value) || 0
              const heightPct = Math.max(0, Math.min(100, (raw / yMax) * 100))
              return (
                <div
                  key={i}
                  className="relative flex flex-col items-center hover:z-20"
                  style={{ width: `${resolvedCellWidth}px` }}
                >
                  {/* Plot column — 187px (top label gridline → bottom 0 line) */}
                  <div className="relative w-full h-[187px]">
                    {/* Vertical dashed gridline through cell centre */}
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-moss" />
                    {/* Bar — anchored to 0 line, height proportional to value */}
                    <div
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-tl-[6px] rounded-tr-[6px] group cursor-default"
                      style={{
                        width: `${resolvedBarWidth}px`,
                        height: `${heightPct}%`,
                        backgroundImage: gradient,
                      }}
                      role={bar.tooltip ? 'button' : undefined}
                      aria-label={bar.tooltip ? `${bar.binLabel}: ${raw}` : undefined}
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
                  {/* 8px gap between plot column and bin label */}
                  <div className="h-[8px] shrink-0" />
                  {/* X-axis bin label */}
                  <p
                    className="text-[10px] font-demibold text-ocean leading-[14px] text-center"
                    style={{ width: `${Math.min(resolvedCellWidth, 120)}px` }}
                  >
                    {bar.binLabel}
                  </p>
                </div>
              )
            })}
          </div>

          {/* L-shaped solid axes — left vertical + bottom horizontal in
              ocean. Drawn AFTER the bars so the solid lines paint over
              them. Left edge x=40 lines up with where the dashed
              gridlines start; bottom edge sits on the 0 gridline. */}
          <div
            className="absolute border-l border-b border-ocean pointer-events-none"
            style={{ left: 40, right: 0, top: 13, height: 187 }}
          />
        </div>
      </div>

      {/* X-axis title — 12px Regular black, centred under the chart */}
      <p className="text-[12px] leading-[14px] text-black text-center whitespace-nowrap">
        {xAxisTitle}
      </p>
    </div>
  )
}
