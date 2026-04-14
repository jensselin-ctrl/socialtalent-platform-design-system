/**
 * PresenterImageCircle — Circular presenter/speaker photo
 *
 * Matches the Figma "PresenterImageCircle" component (node 663-3691).
 * The source image (typically a wide 16:9 landscape video frame) is
 * rendered larger than the circle and positioned so the presenter's
 * face is centred inside the clipped area — matching the Figma crop.
 *
 * Props:
 *   size            'big' | 'small'   default: 'small'
 *   src             string   — image URL
 *   alt             string   — alt text for the image (default: '')
 *   className       string
 *
 * Sizes:
 *   big    60px  — large presenter photo, no border
 *   small  32px  — compact presenter photo with 2px white border + shadow
 */

const SIZE_CONFIG = {
  big:   { sizePx: 60, sizeClass: 'size-[60px]', border: false },
  small: { sizePx: 32, sizeClass: 'size-[32px]', border: true },
}

export default function PresenterImageCircle({
  size = 'small',
  src,
  alt = '',
  className = '',
}) {
  const config = SIZE_CONFIG[size] ?? SIZE_CONFIG.small
  /* Render the image ~3× wider than the circle so a wide 16:9
     landscape frame zooms into the face (matching the Figma crop).   */
  const imgWidth = Math.round(config.sizePx * 3)

  return (
    <div
      className={[
        config.sizeClass,
        'relative rounded-full overflow-hidden shrink-0',
        config.border && 'ring-2 ring-white shadow-[0_0_4px_rgba(0,0,0,0.15)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <img
        src={src}
        alt={alt}
        className="absolute max-w-none"
        style={{
          width: `${imgWidth}px`,
          height: 'auto',
          left: '50%',
          top: '0',
          transform: 'translate(-50%, -5%)',
        }}
      />
    </div>
  )
}
