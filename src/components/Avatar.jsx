/**
 * Avatar — User avatar showing initials or a photo
 *
 * Matches the Figma "Initials" component (node 635-3219).
 *
 * Props:
 *   variant     'nav-bar' | 'big' | 'tag' | 'my-progress'
 *               | 'photo-small' | 'photo-chat' | 'photo-feedback'   default: 'nav-bar'
 *   initials    string   — 1–2 character initials shown in non-photo variants
 *   src         string   — image URL for photo variants
 *   alt         string   — alt text for photo (default: '')
 *   className   string
 *
 * Sizes:
 *   nav-bar       20px  — nav bar top-right user badge
 *   big           40px  — profile header, cards
 *   tag           32px  — mention / tag badge (always shows "@")
 *   my-progress   90px  — large progress panel
 *   photo-small   20px  — inline compact photo (e.g. Cara AI)
 *   photo-chat    40px  — chat / message thread photo
 *   photo-feedback 60px — feedback / detail view photo
 */

const VARIANT_CONFIG = {
  'nav-bar':        { sizeClass: 'size-[20px]',  photo: false, textClass: 'text-[9px] font-demibold leading-none' },
  'big':            { sizeClass: 'size-[40px]',  photo: false, textClass: 'text-accent font-medium leading-5' },
  'tag':            { sizeClass: 'size-[32px]',  photo: false, textClass: 'text-sm font-demibold leading-[18px]', isTag: true },
  'my-progress':    { sizeClass: 'size-[90px]',  photo: false, textClass: 'text-[40px] font-medium leading-5' },
  'photo-small':    { sizeClass: 'size-[20px]',  photo: true },
  'photo-chat':     { sizeClass: 'size-[40px]',  photo: true },
  'photo-feedback': { sizeClass: 'size-[60px]',  photo: true },
}

export default function Avatar({
  variant = 'nav-bar',
  initials = 'SD',
  src,
  alt = '',
  className = '',
}) {
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG['nav-bar']
  const { sizeClass, photo, textClass, isTag } = config

  if (photo) {
    return (
      <div className={`${sizeClass} rounded-full overflow-hidden shrink-0 ${className}`}>
        <img src={src} alt={alt} className="size-full object-cover object-top" />
      </div>
    )
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-black-75 flex items-center justify-center shrink-0 ${className}`}
    >
      <span className={`${textClass} text-white text-center select-none whitespace-nowrap`}>
        {isTag ? '@' : initials}
      </span>
    </div>
  )
}
