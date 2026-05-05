/**
 * Comment — Player-page comment thread row (Figma node 990-3628, 3
 * variants: New comment / Old reply hidden / old reply show).
 *
 * Layout: 40px pear-bg author avatar on the left + right content column
 * (gap-8 normally, gap-20 when replies are expanded). Right column:
 *   - Header row: author DemiBold + time ocean Regular (gap-8)
 *   - Body: 14px Regular, with optional inline DemiBold @mentions or
 *     other emphasis via `{ parts: [{ text, bold }] }`
 *   - Action row: heart toggle + count, Comment + "Reply", optional
 *     "View N replies ▼" / "Hide N replies ▲" toggle
 *   - When expanded, a stack of nested replies (each rendered by
 *     `Comment` again with `nested` so the indent and width match)
 *
 * Nested replies sit in the parent's right content column (NOT under
 * the avatar) so the thread visually steps inward beneath the parent
 * body — matches Figma exactly.
 *
 * Props:
 *   author      string                          DemiBold name
 *   initials    string                          1-2 char fallback initials
 *   time        string                          e.g. "1 second ago"
 *   body        string | { parts: [{ text, bold }] }
 *   likes       number                          default 0
 *   liked       boolean                         shows filled heart
 *   replies     Comment[]                       optional reply data
 *   showReplies boolean | undefined             controlled — toggles reply visibility
 *   defaultShowReplies boolean                  uncontrolled default
 *   onToggleReplies function(next)              fires with the new visibility
 *   onLike      function()                      heart click handler
 *   onReply     function()                      reply click handler
 *   nested      boolean                         pass true for replies (narrower body, no replies-of-replies)
 *   className   string
 */

import { useState } from 'react'
import {
  HeartIcon,
  HeartFilledIcon,
  CommentIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

function PearAvatar({ initials }) {
  return (
    <div className="rounded-full bg-pear flex items-center justify-center shrink-0 size-[40px]">
      <span className="font-medium text-black text-accent leading-[20px] select-none">
        {initials}
      </span>
    </div>
  )
}

function Body({ body, width }) {
  if (typeof body === 'string') {
    return (
      <p
        className="text-sm font-regular text-black leading-[18px]"
        style={{ width }}
      >
        {body}
      </p>
    )
  }
  return (
    <p
      className="text-sm leading-[18px] text-black"
      style={{ width }}
    >
      {body.parts.map((p, i) => (
        <span
          key={i}
          className={p.bold ? 'font-demibold' : 'font-regular'}
        >
          {p.text}
        </span>
      ))}
    </p>
  )
}

function ActionButton({ icon, label, onClick, ariaLabel }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="flex items-center gap-[6px] cursor-pointer text-black"
    >
      {icon}
      <span className="text-xs font-regular text-black leading-[14px]">
        {label}
      </span>
    </button>
  )
}

export default function Comment({
  author = 'Sandra David',
  initials,
  time = '1 second ago',
  body,
  likes = 0,
  liked = false,
  replies = [],
  showReplies: controlledShow,
  defaultShowReplies = false,
  onToggleReplies,
  onLike,
  onReply,
  nested = false,
  className = '',
}) {
  const [internalShow, setInternalShow] = useState(defaultShowReplies)
  const show = controlledShow ?? internalShow

  const setShow = (next) => {
    if (controlledShow === undefined) setInternalShow(next)
    onToggleReplies?.(next)
  }

  const avatarInitials = initials ??
    author.split(/\s+/).map(n => n[0]).slice(0, 2).join('').toUpperCase()

  const bodyWidth = nested ? 850 : 902
  const hasReplies = replies.length > 0

  const Heart = liked ? HeartFilledIcon : HeartIcon

  return (
    <div className={`flex gap-[12px] items-start ${className}`}>
      <PearAvatar initials={avatarInitials} />

      <div
        className={`flex flex-col items-start ${hasReplies && show ? 'gap-[20px]' : 'gap-[8px]'}`}
      >
        {/* Header + body */}
        <div className="flex flex-col gap-[4px] items-start">
          <div className="flex gap-[8px] items-start whitespace-nowrap text-sm leading-[18px]">
            <p className="font-demibold text-black">{author}</p>
            <p className="font-regular text-ocean">{time}</p>
          </div>
          {body && <Body body={body} width={bodyWidth} />}
        </div>

        {/* Action row — replies render header+body only (no actions) per Figma */}
        {!nested && (
        <div className="flex gap-[24px] items-center">
          <ActionButton
            icon={<Heart size={16} />}
            label={String(likes)}
            onClick={onLike}
            ariaLabel={liked ? 'Unlike' : 'Like'}
          />
          <ActionButton
            icon={<CommentIcon size={16} />}
            label="Reply"
            onClick={onReply}
            ariaLabel="Reply"
          />

          {hasReplies && (
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-expanded={show}
              className="flex items-center gap-[6px] cursor-pointer"
            >
              <span className="text-xs font-demibold text-black leading-[14px]">
                {show
                  ? `Hide ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`
                  : `View ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}
              </span>
              {show
                ? <DropdownArrowUpIcon size={16} />
                : <DropdownArrowDownIcon size={16} />}
            </button>
          )}
        </div>
        )}

        {/* Nested replies — rendered in the parent's right column so they
            step in under the parent body, not under the avatar. */}
        {hasReplies && show && (
          <div className="flex flex-col gap-[12px] items-start">
            {replies.map((r, i) => (
              <Comment
                key={i}
                author={r.author}
                initials={r.initials}
                time={r.time}
                body={r.body}
                likes={r.likes}
                liked={r.liked}
                onLike={r.onLike}
                onReply={r.onReply}
                nested
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
