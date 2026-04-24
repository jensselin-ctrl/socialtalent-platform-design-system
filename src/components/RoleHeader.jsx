/**
 * RoleHeader — Hire-page roles table header row
 * (Figma node 12364-13244 "RoleHeader").
 *
 * 1280×60 pear pill with a single left-aligned label ("Your roles" by
 * default). Sits above the roles list on the Hire page — visually
 * analogous to `InsightsRow variant="header"` but much simpler: a
 * single non-sortable cell and no right-hand action slot. Kept as a
 * standalone primitive because the Hire table's column geometry
 * differs from the insights table (wider label column, no action
 * CTA) and future columns will slot in beside this header rather
 * than inside it.
 *
 * Props:
 *   label     string   default: "Your roles"
 *   width     number   default: 1280  — px width of the pill
 *   className string
 */

export default function RoleHeader({ label = 'Your roles', width = 1280, className = '' }) {
  return (
    <div
      className={`h-[60px] bg-pear rounded-[5px] px-[40px] py-[16px] flex items-center ${className}`}
      style={{ width }}
    >
      <p className="text-xs-strong font-demibold leading-[14px] text-black w-[260px]">
        {label}
      </p>
    </div>
  )
}
