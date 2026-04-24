/**
 * InterviewPlanTopbar — Sticky top bar for the Interview-plan page
 * (Figma node 14416-12564 "InterviewPlanStickyTopbar", 3 variants).
 *
 * 1062px white top bar that sits above the interview-plan content:
 *   ┌──────────────────────────────────────────────────────────────┐
 *   │ H3 title                                      [ Actions row ]│
 *   │ Description (14px Regular)                                   │
 *   │                                                              │
 *   │ [ Interview round 1 ][ 2 ][ 3 ] ────── (1px black underline) │
 *   └──────────────────────────────────────────────────────────────┘
 *
 * Three variants driven by a single `variant` prop — each picks the
 * default title, description, and CTA set. Override any piece via
 * explicit props for custom copy / actions.
 *
 *   variant             Figma name                          CTAs
 *   ─────────────────── ─────────────────────────────────── ─────────────────────────
 *   "default"            Default                              Add round · Approve Interview Plan
 *   "role-owner"         View interview plan role owner       View candidates · Add round
 *   "interviewer"        View interview plan interviewer      View candidates
 *
 * Atomic composition:
 *   - Reuses the existing `Button` for every CTA (variant="secondary"
 *     gives the outlined emerald pill; variant="primary" gives the
 *     filled emerald pill). All defaults (emerald colour scheme,
 *     20/12 padding, 16px gap, 14px DemiBold label) already match
 *     the Figma CTA spec — no inline button styling needed.
 *   - Reuses `InterviewPlanTabs` for the round tab row below.
 *   - Icons (`AddIcon`, `CheckIcon`, `ShowIcon`) come from the icon
 *     library.
 *
 * Tab-state props (`rounds`, `count`, `activeRoundIndex`,
 * `onRoundChange`, `defaultActiveRound`) are forwarded verbatim to
 * `InterviewPlanTabs`, so the parent can wire controlled round
 * selection through this single shell.
 *
 * Props:
 *   variant             "default" | "role-owner" | "interviewer"  default: "default"
 *   title               string   — overrides the variant default
 *   description         string   — overrides the variant default
 *
 *   // CTA handlers (render only for variants that include each)
 *   onAddRound          function
 *   onApprove           function
 *   onViewCandidates    function
 *
 *   // Forwarded to InterviewPlanTabs
 *   rounds              string[]
 *   count               2 | 3 | 4
 *   activeRoundIndex    number
 *   defaultActiveRound  number
 *   onRoundChange       function(index)
 *
 *   width               number | string   default: 1062 — outer width
 *   className           string
 */

import Button from './Button'
import InterviewPlanTabs from './InterviewPlanTabs'
import { AddIcon, CheckIcon, ShowIcon } from '../Icons'

const DEFAULT_DESCRIPTION =
  'Quickly tweak questions, add, remove or adjust criteria order, set interview length, or assign interviewers.'

const DEFAULT_TITLE = {
  default: 'Review and approve your interview plan',
  'role-owner': 'Interview plan for [Role name]',
  interviewer: 'Interview plan for [Role name]',
}

export default function InterviewPlanTopbar({
  variant = 'default',
  title,
  description = DEFAULT_DESCRIPTION,

  onAddRound,
  onApprove,
  onViewCandidates,

  rounds,
  count = 3,
  activeRoundIndex,
  defaultActiveRound,
  onRoundChange,

  width = 1062,
  className = '',
}) {
  const resolvedTitle = title ?? DEFAULT_TITLE[variant] ?? DEFAULT_TITLE.default

  return (
    <div
      className={`bg-white flex flex-col gap-[24px] py-[24px] ${className}`}
      style={{ width }}
    >
      {/* Top row — heading block (628px) on the left, CTA row on the
          right. `items-center` keeps a single-line title and a 2-line
          description vertically centred against the CTA row. */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-[4px] items-start w-[628px]">
          <p className="text-h3 font-demibold leading-[29.3px] text-black">
            {resolvedTitle}
          </p>
          <p className="text-sm font-regular leading-[18px] text-black">
            {description}
          </p>
        </div>

        <div className="flex gap-[24px] items-center shrink-0">
          {variant === 'default' && (
            <>
              <Button
                variant="secondary"
                iconRight={<AddIcon />}
                onClick={onAddRound}
              >
                Add round
              </Button>
              <Button
                variant="primary"
                iconRight={<CheckIcon />}
                onClick={onApprove}
              >
                Approve Interview Plan
              </Button>
            </>
          )}

          {variant === 'role-owner' && (
            <>
              <Button
                variant="secondary"
                iconRight={<ShowIcon />}
                onClick={onViewCandidates}
              >
                View candidates
              </Button>
              <Button
                variant="secondary"
                iconRight={<AddIcon />}
                onClick={onAddRound}
              >
                Add round
              </Button>
            </>
          )}

          {variant === 'interviewer' && (
            <Button
              variant="secondary"
              iconRight={<ShowIcon />}
              onClick={onViewCandidates}
            >
              View candidates
            </Button>
          )}
        </div>
      </div>

      {/* Tab row — InterviewPlanTabs already renders the 193×50 pills
          + full-width 1px black underline matching the Figma spec. */}
      <InterviewPlanTabs
        rounds={rounds}
        count={count}
        activeIndex={activeRoundIndex}
        defaultActiveIndex={defaultActiveRound}
        onChange={onRoundChange}
      />
    </div>
  )
}
