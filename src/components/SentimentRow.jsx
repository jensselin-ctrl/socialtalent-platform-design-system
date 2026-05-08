/**
 * SentimentRow — horizontal stacked-bar sentiment-distribution row
 * (Figma node 15938-3806, 12 variants = 2 types × 6 sample numbers).
 *
 * Composes the canonical `SentimentCell` at varying widths to form a
 * full 100 % bar with rounded `overflow-clip` ends. Two types:
 *
 *   `lp`     — 597 px wide. 4 cells in order:
 *              `stronglyAgree` (emerald, fixed) →
 *              `agree`         (pistache, flex-fill) →
 *              `disagree`      (forest, fixed) →
 *              `stronglyDisagree` (stop, fixed).
 *   `course` — 568 px wide. 3 cells (no `agree` cell):
 *              `stronglyAgree` (emerald, flex-fill) →
 *              `disagree`      (forest, fixed) →
 *              `stronglyDisagree` (stop, fixed).
 *
 * Two ways to drive the data:
 *   1. `number` ("01"–"06") — uses Figma seed pixel widths + percentages
 *      verbatim (faithful to the design even where Figma exaggerates the
 *      visual proportions vs the raw values).
 *   2. `values` — `{stronglyAgree, agree?, disagree, stronglyDisagree}`.
 *      Cell widths are computed proportionally from the values; the
 *      flex-fill cell absorbs any rounding remainder.
 *
 * `width` overrides the type-default total (597 / 568). Pass `className`
 * to add wrappers around the bar (e.g. shadows, margins). The bar itself
 * keeps `rounded-[10px] overflow-clip` so cells clip into the rounded
 * silhouette.
 */

import SentimentCell from './SentimentCell'

const LP_DEFAULT_WIDTH = 597
const COURSE_DEFAULT_WIDTH = 568

// Figma seed: pixel widths for the fixed cells + displayed percentages
// per (type, number). The `agree` cell on LP variants and the
// `stronglyAgree` cell on Course variants are flex-fill and absorb the
// remaining space, so their pixel widths aren't listed here.
const LP_SEEDS = {
  '01': { sa: { w: 359, v: 63 }, ag: { v: 27 }, d:  { w: 33, v: 7  }, sd: { w: 23, v: 3 } },
  '02': { sa: { w: 398, v: 69 }, ag: { v: 23 }, d:  { w: 25, v: 5  }, sd: { w: 23, v: 3 } },
  '03': { sa: { w: 341, v: 53 }, ag: { v: 31 }, d:  { w: 45, v: 12 }, sd: { w: 26, v: 4 } },
  '04': { sa: { w: 476, v: 78 }, ag: { v: 15 }, d:  { w: 25, v: 4  }, sd: { w: 23, v: 3 } },
  '05': { sa: { w: 499, v: 83 }, ag: { v: 13 }, d:  { w: 24, v: 3  }, sd: { w: 19, v: 1 } },
  '06': { sa: { w: 269, v: 36 }, ag: { v: 54 }, d:  { w: 23, v: 7  }, sd: { w: 23, v: 3 } },
}

const COURSE_SEEDS = {
  '01': { sa: { v: 90 }, d: { w: 33, v: 7  }, sd: { w: 23, v: 3 } },
  '02': { sa: { v: 92 }, d: { w: 25, v: 5  }, sd: { w: 23, v: 3 } },
  '03': { sa: { v: 84 }, d: { w: 45, v: 12 }, sd: { w: 26, v: 4 } },
  '04': { sa: { v: 93 }, d: { w: 25, v: 4  }, sd: { w: 23, v: 3 } },
  '05': { sa: { v: 94 }, d: { w: 24, v: 5  }, sd: { w: 19, v: 1 } },
  '06': { sa: { v: 89 }, d: { w: 35, v: 8  }, sd: { w: 23, v: 3 } },
}

// Compute proportional pixel widths for `values` mode. The flex-fill cell
// (`agree` for LP, `stronglyAgree` for Course) is left undefined so it
// absorbs any rounding remainder via flex-1.
function widthsFromValues({ type, values, total }) {
  const v = values
  if (type === 'course') {
    return {
      sa: { v: v.stronglyAgree },
      d:  { w: Math.round((v.disagree / 100) * total),         v: v.disagree         },
      sd: { w: Math.round((v.stronglyDisagree / 100) * total), v: v.stronglyDisagree },
    }
  }
  return {
    sa: { w: Math.round((v.stronglyAgree / 100) * total), v: v.stronglyAgree },
    ag: { v: v.agree },
    d:  { w: Math.round((v.disagree / 100) * total),         v: v.disagree         },
    sd: { w: Math.round((v.stronglyDisagree / 100) * total), v: v.stronglyDisagree },
  }
}

export default function SentimentRow({
  type = 'lp',
  number = '01',
  values,
  width,
  className = '',
}) {
  const isLP = type === 'lp'
  // `width="full"` lets the bar inherit its parent's width (e.g. when
  // embedded inside `LpFeedbackBlock`'s 504 px content column). The
  // flex-fill cell absorbs whatever space the fixed cells leave behind.
  const isFullWidth = width === 'full'
  const totalWidth = isFullWidth
    ? null
    : width ?? (isLP ? LP_DEFAULT_WIDTH : COURSE_DEFAULT_WIDTH)

  const seed = values
    ? widthsFromValues({
        type,
        values,
        total: totalWidth ?? (isLP ? LP_DEFAULT_WIDTH : COURSE_DEFAULT_WIDTH),
      })
    : isLP
    ? LP_SEEDS[number] ?? LP_SEEDS['01']
    : COURSE_SEEDS[number] ?? COURSE_SEEDS['01']

  return (
    <div
      className={`
        flex items-center overflow-clip rounded-[10px]
        ${isFullWidth ? 'w-full' : ''}
        ${className}
      `}
      style={isFullWidth ? undefined : { width: totalWidth }}
    >
      {isLP ? (
        <>
          <SentimentCell sentiment="stronglyAgree" value={seed.sa.v} width={seed.sa.w} />
          <SentimentCell sentiment="agree" value={seed.ag.v} width="fill" />
          <SentimentCell sentiment="disagree" value={seed.d.v} width={seed.d.w} />
          <SentimentCell sentiment="stronglyDisagree" value={seed.sd.v} width={seed.sd.w} />
        </>
      ) : (
        <>
          <SentimentCell sentiment="stronglyAgree" value={seed.sa.v} width="fill" />
          <SentimentCell sentiment="disagree" value={seed.d.v} width={seed.d.w} />
          <SentimentCell sentiment="stronglyDisagree" value={seed.sd.v} width={seed.sd.w} />
        </>
      )}
    </div>
  )
}
