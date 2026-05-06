import TabButton from './TabButton'

export default function NotificationsTabBar({
  tabs = ['All', 'My notifications', "Colleagues' activity"],
  activeTab,
  onTabChange,
  heading = 'Notifications',
  width = 1280,
  className = '',
}) {
  const items = tabs.map((t) =>
    typeof t === 'string' ? { label: t, value: t } : t,
  )
  const active = activeTab ?? items[0]?.value

  return (
    <div
      role="tablist"
      className={`relative h-[51px] ${className}`}
      style={{ width }}
    >
      <h3 className="absolute left-0 top-1/2 -translate-y-1/2 text-h3 text-black">
        {heading}
      </h3>

      <div className="absolute top-0 bottom-px left-[326px] flex gap-[24px] items-start">
        {items.map((t) => (
          <TabButton
            key={t.value}
            size="small"
            active={t.value === active}
            onClick={() => onTabChange?.(t.value)}
            className="w-[194px] h-[50px] overflow-hidden"
          >
            {t.label}
          </TabButton>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-px bg-black"
      />
    </div>
  )
}
