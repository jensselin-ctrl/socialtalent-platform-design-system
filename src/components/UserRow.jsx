/**
 * UserRow — User list item row
 *
 * Avatar + name + email row. Typically used inside a user-picker dropdown or
 * list. Hover state switches background to frost. Optional "certified" badge
 * renders `CertifiedIcon` after the name.
 *
 * Props:
 *   name        string   — full name (e.g. "Stella Davids")
 *   email       string   — email address
 *   initials    string   — 1–2 character fallback initials                default: derived from name
 *   src         string   — optional photo URL (renders photo avatar instead of initials)
 *   certified   boolean  — shows emerald certified badge after the name    default: false
 *   onClick     function — row click handler (row becomes a button when set)
 *   className   string
 */

import Avatar from './Avatar'
import { CertifiedIcon } from '../Icons'

function deriveInitials(name) {
  if (!name) return ''
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export default function UserRow({
  name = '',
  email = '',
  initials,
  src,
  certified = false,
  onClick,
  className = '',
}) {
  const avatarInitials = initials ?? deriveInitials(name)
  const Tag = onClick ? 'button' : 'div'
  const interactiveProps = onClick
    ? { type: 'button', onClick }
    : {}

  return (
    <Tag
      {...interactiveProps}
      className={[
        'flex items-center gap-5 px-4 py-2 rounded-[4px]',
        'bg-white hover:bg-frost transition-colors',
        onClick ? 'w-full text-left cursor-pointer' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {src
        ? <Avatar variant="photo-chat" src={src} alt={name} />
        : <Avatar variant="big" initials={avatarInitials} />
      }

      <div className="flex flex-col gap-[2px] items-start min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-h4 font-demibold text-black leading-[21.9px] whitespace-nowrap">
            {name}
          </p>
          {certified && (
            <CertifiedIcon
              size={16}
              className="[&_path:first-child]:fill-emerald shrink-0"
            />
          )}
        </div>
        <p className="text-xs font-regular text-black leading-[14px] whitespace-nowrap">
          {email}
        </p>
      </div>
    </Tag>
  )
}
