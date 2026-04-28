/**
 * CaraChatMessage — Cara AI chat thread row
 * (Figma node 2042-1515 "Interactions on AI chat", 6 variants).
 *
 * One row in the Cara chat thread surface — the visual building block
 * the chat scroll panel stacks. Six variants cover every shape Cara
 * can show:
 *
 *   - `response`   — 40px Cara avatar + "Cara" name + sound toggle +
 *                    multi-paragraph body (children slot). Used for
 *                    every assistant reply.
 *   - `user`       — 519px-max pear pill on the left with the user's
 *                    question (message prop).
 *   - `loading`    — Cara avatar + name + sound + 5-dot
 *                    `ThinkingIndicator` underneath. Replaces the body
 *                    while Cara is generating.
 *   - `error`      — Cara avatar + name + sound + error caption +
 *                    "Try again" emerald CTA centred underneath.
 *   - `template`   — 568px frost pill: bold title + 24px InfoIcon +
 *                    small "Review template" emerald CTA. Used to
 *                    surface a saved interview-plan template inside
 *                    the conversation.
 *   - `criteria`   — 568px frost pill: numbered list item + small
 *                    × remove icon button. Used to surface a hiring
 *                    criterion the user can dismiss inline.
 *
 * Atomic composition: reuses `IconActionButton` (sound toggle + remove
 * × button — both get the lime-hover + ocean tooltip for free), the
 * canonical `Button` (Try again CTA — primary emerald with `ResetIcon`,
 * Review template CTA — `size="small"` with `ArrowRightIcon`),
 * `ThinkingIndicator` (loading body), and `SoundOffIcon` /
 * `SoundOnIcon` / `InfoIcon` from the icon library. Cara's avatar is
 * a 40px square image — passed in via the `src` prop so the consumer
 * controls which asset (`assets/cara.png` in the app showcase).
 */

import { useState } from 'react'
import {
  SoundOffIcon,
  SoundOnIcon,
  InfoIcon,
  ResetIcon,
  XIcon,
  ArrowRightIcon,
} from '../Icons'
import Avatar from './Avatar'
import Button from './Button'
import IconActionButton from './IconActionButton'
import ThinkingIndicator from './ThinkingIndicator'
import CaraTypewriter from './CaraTypewriter'

function CaraAvatar({ src, alt = 'Cara' }) {
  // Reuses the canonical `Avatar` primitive — `photo-chat` is the
  // 40px chat-row photo variant (rounded-full + overflow-hidden) used
  // everywhere a photo avatar appears in a thread. Falls back to
  // initials "C" if no `src` is supplied so the layout stays intact
  // in dev / showcases without the bundled asset.
  if (src) return <Avatar variant="photo-chat" src={src} alt={alt} />
  return <Avatar variant="big" initials="C" />
}

function NameRow({ name, muted, onSoundToggle }) {
  // Reuses `IconActionButton` so the sound toggle gets the platform
  // lime-hover + ocean tooltip behaviour for free. Mirrors the
  // `Type=Sound off active, State=Hover` Figma frame exactly (4px
  // padding, 20px icon, "Sound off" tooltip above). Clicking flips
  // the icon + tooltip ("Sound off" → "Sound on" or vice-versa) so
  // the visual state always matches the *current* mute state.
  const Icon = muted ? SoundOffIcon : SoundOnIcon
  const label = muted ? 'Sound off' : 'Sound on'
  return (
    <div className="flex gap-[8px] items-center">
      <p className="text-h4 font-demibold leading-[21.9px] text-black whitespace-nowrap">
        {name}
      </p>
      <IconActionButton
        icon={<Icon size={20} />}
        label={label}
        onClick={onSoundToggle}
      />
    </div>
  )
}

export default function CaraChatMessage({
  variant = 'response',
  name = 'Cara',
  src,
  // Sound toggle: controlled via `muted` + `onSoundToggle`, or
  // uncontrolled via `defaultMuted` (the row tracks state internally
  // and flips icon + tooltip on every click — matches the Figma
  // "Sound off active → Sound on" toggle behaviour).
  muted,
  defaultMuted = true,
  onSoundToggle,

  // response variant — pass `children` for static rendering, OR
  // `paragraphs` + `typing` to stream the reply with the
  // `CaraTypewriter` gradient fade-in.
  children,
  paragraphs,
  typing = false,
  cps = 60,
  onTypingDone,

  // user variant
  message = '',

  // error variant
  errorMessage = 'Oops, something has gone wrong.',
  tryAgainLabel = 'Try again',
  onTryAgain,

  // template variant
  title = '',
  onInfo,
  reviewLabel = 'Review template',
  onReviewTemplate,

  // criteria variant
  number,
  text = '',
  onRemove,

  className = '',
}) {
  // Sound toggle — controlled or uncontrolled
  const isControlled = muted !== undefined
  const [internalMuted, setInternalMuted] = useState(defaultMuted)
  const isMuted = isControlled ? muted : internalMuted
  const handleSoundToggle = () => {
    if (!isControlled) setInternalMuted((m) => !m)
    onSoundToggle?.(!isMuted)
  }

  if (variant === 'user') {
    // Right-aligned within the same 628px chat-row width that Cara's
    // avatar-led messages occupy — so the user pill's right edge
    // lines up with the right edge of Cara's body text column. Pill
    // hugs its content (text-only sizing) up to 628px max.
    return (
      <div className={`flex justify-end w-[628px] ${className}`}>
        <div className="bg-pear rounded-[10px] p-[20px] max-w-[628px] flex items-start">
          <p className="text-body font-regular leading-[20px] text-black">{message}</p>
        </div>
      </div>
    )
  }

  if (variant === 'template') {
    return (
      <div
        className={`bg-frost rounded-[10px] pl-[40px] pr-[24px] py-[20px] flex items-center justify-between w-[628px] ${className}`}
      >
        <p className="text-accent font-demibold leading-[20px] text-black w-[280px]">
          {title}
        </p>
        <div className="flex gap-[24px] items-center">
          {onInfo ? (
            <button
              type="button"
              onClick={onInfo}
              aria-label="More info"
              className="inline-flex items-center justify-center text-black"
            >
              <InfoIcon size={24} />
            </button>
          ) : (
            <span className="inline-flex items-center justify-center text-black size-[24px]" aria-hidden="true">
              <InfoIcon size={24} />
            </span>
          )}
          <Button
            size="small"
            iconRight={<ArrowRightIcon size={12} />}
            onClick={onReviewTemplate}
          >
            {reviewLabel}
          </Button>
        </div>
      </div>
    )
  }

  if (variant === 'criteria') {
    return (
      <div
        className={`bg-frost rounded-[10px] px-[24px] py-[16px] flex items-center justify-between w-[628px] ${className}`}
      >
        <div className="flex gap-[4px] items-start text-sm leading-[18px] text-black">
          {number != null && (
            <span className="font-demibold w-[20px] shrink-0">{number}.</span>
          )}
          <p className="font-regular w-[448px]">{text}</p>
        </div>
        <IconActionButton
          size="small"
          icon={<XIcon size={12} />}
          label="Remove"
          onClick={onRemove}
        />
      </div>
    )
  }

  // Avatar-led variants: response / loading / error all share the
  // 40px Cara avatar + 20px gap + name row layout. The body slot
  // varies per variant.
  const avatarRow = (
    <div className="flex gap-[20px] items-start">
      <CaraAvatar src={src} alt={name} />
      <div className="flex flex-col gap-[8px] items-start">
        <NameRow name={name} muted={isMuted} onSoundToggle={handleSoundToggle} />
        {variant === 'response' && (
          <div className="text-body font-regular leading-[20px] text-black w-[568px] whitespace-pre-wrap flex flex-col gap-[20px]">
            {typing && Array.isArray(paragraphs) ? (
              <CaraTypewriter
                paragraphs={paragraphs}
                cps={cps}
                onDone={onTypingDone}
              />
            ) : (
              children
            )}
          </div>
        )}
        {variant === 'error' && (
          <p className="text-body font-medium leading-[20px] text-black w-[568px]">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  )

  if (variant === 'loading') {
    // Same 40 + 20 + 568 = 628 row as the response variant (the name
    // area keeps its 568px width even though only "Cara" + sound icon
    // sit inside it — this is the Figma spec). The outer column is
    // `items-center`, so the ThinkingIndicator centres under the full
    // 628px row width — not under just the "Cara" + sound group.
    return (
      <div className={`flex flex-col gap-[20px] items-center w-[628px] ${className}`}>
        <div className="flex gap-[20px] items-start w-full">
          <CaraAvatar src={src} alt={name} />
          <div className="w-[568px]">
            <NameRow name={name} muted={isMuted} onSoundToggle={handleSoundToggle} />
          </div>
        </div>
        <ThinkingIndicator />
      </div>
    )
  }

  if (variant === 'error') {
    // Per Figma: Try again CTA is centred under the 628px avatar row
    // (`flex-col items-center` — the column's intrinsic width matches
    // the widest child, the avatar row at 628px, so `items-center`
    // centres the narrower CTA within that 628px frame). The showcase
    // can still left-align the whole 628px-wide component on the page.
    return (
      <div className={`flex flex-col gap-[20px] items-center w-[628px] ${className}`}>
        {avatarRow}
        <Button
          onClick={onTryAgain}
          iconRight={<ResetIcon size={16} className="-scale-x-100" />}
        >
          {tryAgainLabel}
        </Button>
      </div>
    )
  }

  // Default: 'response'
  return <div className={className}>{avatarRow}</div>
}
