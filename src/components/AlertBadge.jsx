/**
 * AlertBadge — Notification count badge
 *
 * Props:
 *   count       number   — notification count (shows 9+ when > 9)
 *   className   string
 */

export default function AlertBadge({ count = 0, className = '' }) {
  const label = count > 9 ? '9+' : String(count)

  return (
    <span
      aria-label={`${count} notification${count !== 1 ? 's' : ''}`}
      className={[
        'inline-flex items-center justify-center',
        'w-4 h-4 rounded-full bg-lime shrink-0',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span className="text-xxs-strong font-demibold text-black leading-none">
        {label}
      </span>
    </span>
  )
}
