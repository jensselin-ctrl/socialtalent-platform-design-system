export default function DropdownMenuItem({
  children,
  selected = false,
  disabled = false,
  onClick,
  className = '',
}) {
  return (
    <div
      role="option"
      aria-selected={selected}
      onClick={!disabled ? onClick : undefined}
      className={[
        'px-[9px] py-[13px] rounded-[2px] cursor-pointer transition-colors whitespace-nowrap',
        selected
          ? 'bg-ocean text-white'
          : 'bg-frost text-black hover:bg-emerald hover:text-white',
        disabled ? 'opacity-40 pointer-events-none' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="text-xs-semi font-medium leading-[14px]">{children}</span>
    </div>
  )
}
