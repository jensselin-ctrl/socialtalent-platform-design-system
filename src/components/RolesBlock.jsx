/**
 * RolesBlock — Hire-page roles / templates table row
 * (Figma node 12364-13249 "RolesBlock", covers 16 variants).
 *
 * 1280px pill shown below `RoleHeader`. Two `type` families, two colour
 * schemes, and an `edit` flag that toggles the owner-mode 3-dot menu:
 *
 *   type    = 'role'     → 3 outlined emerald CTAs (Interview plan /
 *                          Candidates / Practice) + 1 filled emerald
 *                          "Launch interview" CTA.
 *   type    = 'template' → 24px Info icon + 1 filled emerald
 *                          "Use this template" CTA.
 *   colour  = 'green'    → frost bg → pear on hover.
 *   colour  = 'grey'     → black-5 bg → black-10 on hover.
 *   edit    = true       → trailing 32px vertical 3-dot menu.
 *   edit    = false      → no menu (viewer mode).
 *
 * Meta line (below title, 12px Regular) follows the Figma matrix:
 *   role + edit     → single line "Status: New"
 *   role + !edit    → "Status: New | Assigned interview(s): round 2"
 *   template + edit → "You created this template | Date: 23 Feb 2026"
 *   template + !edit→ "Created by: Andrew adams   | Date: 23 Feb 2026"
 *
 * Hover visuals are CSS-only (no JS state) — matches the `HomeBlock`
 * pattern. All callbacks are optional so the showcase can render the
 * block as a static display card.
 *
 * Atomic composition — no new primitives:
 *   - Icons: `InterviewingIcon` (Interview plan), `UserIcon` (Candidates),
 *     `AiPoweredIcon` (Practice), `ArrowRightIcon` (trailing), `InfoIcon`
 *     (template), `DotsVerticalIcon` (3-dot menu).
 *
 * Props:
 *   type               "role" | "template"             default: "template"
 *   colour             "green" | "grey"                default: "green"
 *   edit               boolean                         default: true
 *   title              string                          default: "Product marketing manager"
 *
 *   // meta overrides (all default from the Figma matrix above)
 *   status             string — role variants, e.g. "Status: New"
 *   assignedLabel      string — role + !edit trailing meta, e.g. "Assigned interview(s): round 2"
 *   createdByLabel     string — template + !edit leading meta
 *   ownerLabel         string — template + edit leading meta, e.g. "You created this template"
 *   dateLabel          string — shared trailing meta, e.g. "Date: 23 Feb 2026"
 *
 *   // role callbacks
 *   onInterviewPlan    function
 *   onCandidates       function
 *   onPractice         function
 *   onLaunchInterview  function
 *
 *   // template callbacks
 *   onInfo             function
 *   onUseTemplate      function
 *
 *   // owner (edit) menu — rendered via `DotsMenu` (vertical 3-dot trigger
 *   // + right-aligned DropdownMenu). Default option sets match Figma:
 *   //   role     → Delete this role / Edit role manager(s) / Edit role
 *   //              title / Save interview plan as template
 *   //   template → Delete this template
 *   roleMenuOptions      string[]            — override role menu options
 *   templateMenuOptions  string[]            — override template menu options
 *   onMenuSelect         function(option)    — fires when a menu option is clicked
 *
 *   width              number  — pill width in px (default 1280). Pass `1216`
 *                              when nesting inside a 1280px card with 32px padding
 *                              (as in `RolesPanel`). Alternatively override via
 *                              `className` — e.g. `w-full` inside a fixed column.
 *   className          string
 */

import {
  InterviewingIcon,
  UserIcon,
  AiPoweredIcon,
  ArrowRightIcon,
  InfoIcon,
} from '../Icons'
import DotsMenu from './DotsMenu'

// Default owner-menu option sets per the Figma spec. Parents can override
// either set via `roleMenuOptions` / `templateMenuOptions`.
const DEFAULT_ROLE_MENU_OPTIONS = [
  'Delete this role',
  'Edit role manager(s)',
  'Edit role title',
  'Save interview plan as template',
]
const DEFAULT_TEMPLATE_MENU_OPTIONS = ['Delete this template']

/* ---------- internal button helpers ---------- */

// Outlined emerald 12px DemiBold pill — matches the Figma "CTA / Secondary
// small" style used for Interview plan / Candidates / Practice. Not the
// canonical `Button variant="secondary"` because that one uses the Button's
// hover-fill behaviour; here we want a plain outlined pill with no hover
// state so the row-level bg-hover stays the only animation.
function OutlineCta({ label, icon, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-emerald rounded-[4px] px-[16px] py-[8px] inline-flex items-center gap-[12px] text-xs-strong font-demibold text-emerald whitespace-nowrap shrink-0"
    >
      {label}
      <span className="inline-flex size-[12px] items-center justify-center shrink-0">
        {icon}
      </span>
    </button>
  )
}

// Filled emerald 12px DemiBold pill with trailing `ArrowRightIcon` — shared
// between "Launch interview" (role) and "Use this template" (template).
function FilledCta({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-emerald rounded-[4px] px-[16px] py-[8px] inline-flex items-center gap-[12px] text-xs-strong font-demibold text-white whitespace-nowrap shrink-0 hover:bg-leaf transition-colors"
    >
      {label}
      <ArrowRightIcon size={12} className="text-white" />
    </button>
  )
}

/* ---------- component ---------- */

export default function RolesBlock({
  type = 'template',
  colour = 'green',
  edit = true,
  title = 'Product marketing manager',
  status = 'Status: New',
  assignedLabel = 'Assigned interview(s): round 2',
  createdByLabel = 'Created by: Andrew adams',
  ownerLabel = 'You created this template',
  dateLabel = 'Date: 23 Feb 2026',
  onInterviewPlan,
  onCandidates,
  onPractice,
  onLaunchInterview,
  onInfo,
  onUseTemplate,
  roleMenuOptions,
  templateMenuOptions,
  onMenuSelect,
  width = 1280,
  className = '',
}) {
  const isRole = type === 'role'
  const isTemplate = type === 'template'

  // Row background: frost/pear for green, black-5/black-10 for grey.
  const rowBg =
    colour === 'grey'
      ? 'bg-black-5 hover:bg-black-10'
      : 'bg-frost hover:bg-pear'

  // Build the meta pair (left | right) per the Figma matrix.
  let metaLeft = null
  let metaRight = null
  if (isRole && !edit) {
    metaLeft = status
    metaRight = assignedLabel
  } else if (isTemplate && edit) {
    metaLeft = ownerLabel
    metaRight = dateLabel
  } else if (isTemplate && !edit) {
    metaLeft = createdByLabel
    metaRight = dateLabel
  }

  // role + edit gets a single "Status: New" line below the title (no pipe,
  // no second value) — rendered separately to keep the generic meta row
  // above simple.
  const showRoleStatusLine = isRole && edit

  return (
    <div
      className={`rounded-[5px] pl-[40px] pr-[24px] py-[20px] flex items-center justify-between transition-colors ${rowBg} ${className}`}
      style={{ width }}
    >
      {/* Left — title + meta */}
      <div className="flex flex-col items-start justify-center">
        <p className="text-sm-strong font-demibold leading-[18px] text-black w-[400px]">
          {title}
        </p>

        {metaLeft && (
          // Pipe separator is a 1px black vertical line (`w-px h-[15px]`)
          // — same pattern as `ContentMetaRow`.
          <div className="flex items-center gap-[8px] pt-[0px]">
            <p className="text-xs font-regular leading-[14px] text-black whitespace-nowrap">
              {metaLeft}
            </p>
            <span className="w-px h-[15px] bg-black shrink-0" />
            <p className="text-xs font-regular leading-[14px] text-black whitespace-nowrap">
              {metaRight}
            </p>
          </div>
        )}

        {showRoleStatusLine && (
          <p className="text-xs font-regular leading-[14px] text-black w-[400px]">
            {status}
          </p>
        )}
      </div>

      {/* Right — CTAs (+ optional 3-dot menu).
          Figma node 12364-13249 uses two extra rules in viewer mode (no
          3-dot menu) so the CTAs don't slide all the way to the right
          edge of the row:
            - Role + viewer    → `pr-[56px]` on the container (≈ width
              of the 32px DotsMenu + its 24px preceding gap).
            - Template + viewer → fixed `w-[258px]` so the info icon +
              "Use this template" pair occupies the same horizontal
              slot the edit-mode variant uses.
          Both rules make viewer-mode rows visually align with their
          edit-mode counterparts. */}
      <div
        className={[
          'flex items-center gap-[24px] shrink-0',
          isRole && !edit ? 'pr-[56px]' : '',
          isTemplate && !edit ? 'w-[258px]' : '',
        ].filter(Boolean).join(' ')}
      >
        {isRole && (
          <>
            <OutlineCta
              label="Interview plan"
              icon={<InterviewingIcon size={12} />}
              onClick={onInterviewPlan}
            />
            <OutlineCta
              label="Candidates"
              icon={<UserIcon size={12} />}
              onClick={onCandidates}
            />
            <OutlineCta
              label="Practice"
              icon={<AiPoweredIcon size={12} />}
              onClick={onPractice}
            />
            <FilledCta label="Launch interview" onClick={onLaunchInterview} />
          </>
        )}

        {isTemplate && (
          <>
            <button
              type="button"
              onClick={onInfo}
              aria-label="More info"
              className="inline-flex size-[24px] items-center justify-center shrink-0"
            >
              <InfoIcon size={24} />
            </button>
            <FilledCta label="Use this template" onClick={onUseTemplate} />
          </>
        )}

        {edit && (
          <DotsMenu
            options={
              isRole
                ? (roleMenuOptions ?? DEFAULT_ROLE_MENU_OPTIONS)
                : (templateMenuOptions ?? DEFAULT_TEMPLATE_MENU_OPTIONS)
            }
            onSelect={onMenuSelect}
            size={32}
            align="right"
          />
        )}
      </div>
    </div>
  )
}
