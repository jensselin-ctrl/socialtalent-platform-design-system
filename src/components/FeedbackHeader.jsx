/**
 * FeedbackHeader — Interview-feedback page metadata strip (Figma 15057-14174).
 *
 * 20px-tall horizontal row of four icon + 14px Regular label cells separated
 * by 1px × 20px black hairlines. Mirrors the Figma node 1:1:
 *   [FeedbackIcon]  Interview Feedback
 *   [UserIcon]      Candidate: {name}
 *   [CalenderIcon]  Date {date}
 *   [WarningIcon]   Severity Guidance: {severity}
 *
 * All segments are 16px icons + 12px gaps everywhere (icon ↔ label ↔ pipe).
 */
import { FeedbackIcon, UserIcon, CalenderIcon, WarningIcon } from '../Icons'

const Pipe = () => (
  <div className="w-px h-[20px] bg-black shrink-0" aria-hidden="true" />
)

const Cell = ({ icon, children }) => (
  <div className="flex items-center gap-[12px]">
    {icon}
    <p className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
      {children}
    </p>
  </div>
)

export default function FeedbackHeader({
  title = 'Interview Feedback',
  candidate = 'Anna Thompson',
  date = '12 Oct 2025',
  severity = 'Critical',
  className = '',
}) {
  return (
    <div className={`flex items-center gap-[12px] ${className}`}>
      <Cell icon={<FeedbackIcon size={16} />}>{title}</Cell>
      <Pipe />
      <Cell icon={<UserIcon size={16} />}>{`Candidate: ${candidate}`}</Cell>
      <Pipe />
      <Cell icon={<CalenderIcon size={16} />}>{`Date ${date}`}</Cell>
      <Pipe />
      <Cell icon={<WarningIcon size={16} />}>{`Severity Guidance: ${severity}`}</Cell>
    </div>
  )
}
