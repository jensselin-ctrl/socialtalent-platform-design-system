import { InterviewingIcon } from '../Icons'

export default function IconBlockHeader({
  icon = <InterviewingIcon size={32} />,
  label = 'Interviewer performance',
  className = '',
}) {
  return (
    <div className={`inline-flex items-center gap-[24px] ${className}`}>
      <span className="shrink-0 size-[32px] inline-flex items-center justify-center">
        {icon}
      </span>
      <h3 className="text-h3 font-demibold text-black whitespace-nowrap">
        {label}
      </h3>
    </div>
  )
}
