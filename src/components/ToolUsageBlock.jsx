import { Hire1Icon } from '../Icons'

export default function ToolUsageBlock({
  icon = <Hire1Icon size={32} />,
  value = '1840000',
  label = 'Roles Created',
  stretch = false,
  className = '',
}) {
  const sizeClasses = stretch
    ? 'flex-1 min-w-px self-stretch'
    : 'w-[224px]'
  return (
    <div
      className={`bg-lime rounded-[10px] p-[24px] flex flex-col items-start gap-[12px] text-ocean ${sizeClasses} ${className}`}
    >
      <span className="shrink-0 size-[32px] inline-flex items-center justify-center">
        {icon}
      </span>
      <div className="flex flex-col w-full">
        <p className="text-h2 font-demibold w-full">{value}</p>
        <p className="text-sm-strong font-demibold w-full">{label}</p>
      </div>
    </div>
  )
}
