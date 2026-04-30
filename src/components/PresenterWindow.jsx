/**
 * PresenterWindow — Rectangular presenter thumbnail card for Explore
 * content (Figma node 667-5855, 4 variants = state × infoBar):
 *
 *   - Default, no info bar
 *   - Default, with "New" info bar (top-left)
 *   - Hover,   no info bar
 *   - Hover,   with "New" info bar
 *
 * 329×189 frame with 16 px rounded corners, presenter photo cover-cropped
 * inside. Hovering the card fades in the `ExploreHoverBar` overlay along
 * the bottom edge — its own bottom corners are pre-rounded to 16 px so it
 * sits flush inside the card's silhouette.
 *
 * Atomic composition:
 *   - `InfoBar type="new"`     — top-left "New" pill (existing component)
 *   - `ExploreHoverBar`        — bottom hover overlay (existing component)
 *
 * Hover reveal is pure CSS via Tailwind's default `group` modifier
 * (`opacity-0 group-hover:opacity-100`), mirroring the same convention
 * used by `HomeBlock` for its on-hover CTA + Remove row.
 *
 * Props:
 *   src           string   — presenter image URL
 *   alt           string   default: ''
 *   imagePosition string   default: 'center' — CSS object-position for face crop
 *   newBadge      boolean  default: false   — show the forest "New" InfoBar overlay
 *   onPlay / onSave / onRecommend / onCopyLink   functions — forwarded to ExploreHoverBar
 *   width / height number  default: 329 / 189
 *   className     string
 */

import InfoBar from './InfoBar'
import ExploreHoverBar from './ExploreHoverBar'

export default function PresenterWindow({
  src,
  alt = '',
  imagePosition = 'center',
  newBadge = false,
  onPlay,
  onSave,
  onRecommend,
  onCopyLink,
  width = 329,
  height = 189,
  className = '',
}) {
  return (
    <div
      className={`group/card relative overflow-hidden rounded-[16px] ${className}`}
      style={{ width, height }}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: imagePosition }}
        />
      )}

      {newBadge && (
        <div className="absolute top-[16px] left-[16px]">
          <InfoBar type="new" />
        </div>
      )}

      {/* Bottom hover bar — fades in on card hover. Width matches the
          card so its pre-rounded bottom corners line up with the
          card's outer radius. */}
      <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover/card:opacity-100 transition-opacity">
        <ExploreHoverBar
          width={width}
          onPlay={onPlay}
          onSave={onSave}
          onRecommend={onRecommend}
          onCopyLink={onCopyLink}
        />
      </div>
    </div>
  )
}
