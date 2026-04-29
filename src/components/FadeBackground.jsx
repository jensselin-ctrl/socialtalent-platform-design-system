/**
 * FadeBackground — Cara hero emerald→ocean backdrop
 * (Figma node 14003-19229 "Fade background", 4 variants:
 *  Rectangle 1567 / 1568 / 1569 / 1570).
 *
 * Default 1440×831 immersive backdrop for the Cara hero / voice
 * experience. A 150° emerald→ocean linear gradient on a square
 * layer that rotates around the container's centre so the bright
 * emerald hot-spot orbits the backdrop's 4 corners (TL → TR → BR →
 * BL) and back over a 16s loop. Sister motion of
 * `VoiceBackgroundAnimation` (light pastel bloom on white) — same
 * 16s cadence so the two animations feel related when used
 * together (e.g. `VoiceBackgroundAnimation` for the local Cara
 * panel + `FadeBackground` for the surrounding hero canvas).
 *
 * The 4 Figma variants — each defined as a transform of the same
 * base gradient — collapse into 4 static rotation snapshots:
 *
 *   - frame=0 (Rectangle 1567 "TL"): rotate 0°
 *   - frame=1 (Rectangle 1568 "TR"): rotate 60°
 *   - frame=2 (Rectangle 1570 "BR"): rotate 180°
 *   - frame=3 (Rectangle 1569 "BL"): rotate 240°
 *
 * Pass `animated={false}` + a `frame` index to render any single
 * Figma frame for showcases — same convention as
 * `VoiceBackgroundAnimation`, `TalkingIndicator`, and
 * `ThinkingIndicator`.
 *
 * Geometry / no-cutoff: the inner gradient layer is a square of
 * side `√(width² + height²)` (= the container's diagonal),
 * absolutely centred. That oversize is enough to fully cover the
 * rectangular container at every rotation angle, so the visible
 * gradient never reveals an empty corner. `overflow-hidden` on the
 * outer container clips the layer's spillover.
 *
 * Atomic composition: pure layout primitive — no other components
 * reused. The `fade-bg` keyframe lives in `tailwind.config.js`
 * (`animate-fade-bg`) so the motion can be reused on any
 * voice-experience surface without re-declaring it.
 *
 * Usage:
 *   <FadeBackground />                       // default 1440×831, animated
 *   <FadeBackground width={1280} height={720} />
 *   <FadeBackground animated={false} frame={2} />  // static BR frame
 */

const FRAME_ANGLES = [0, 60, 180, 240] // TL / TR / BR / BL

const GRADIENT =
  'linear-gradient(150deg, #147D5C 0%, #02271F 100%)'

export default function FadeBackground({
  width = 1440,
  height = 831,
  animated = true,
  frame = 0,
  className = '',
}) {
  // Square layer with side = container diagonal so any rotation
  // fully inscribes the rectangular container. Ceil to avoid a
  // sub-pixel gap at the corners during animation.
  const diag = Math.ceil(Math.sqrt(width * width + height * height))

  // Static-frame transform must keep the centre-anchor translate
  // intact (the layer is positioned at `left-1/2 top-1/2` and must
  // be translated back by 50% of its own size, then rotated).
  const staticAngle = FRAME_ANGLES[Math.max(0, Math.min(FRAME_ANGLES.length - 1, frame))]
  const layerStyle = {
    width: diag,
    height: diag,
    background: GRADIENT,
    ...(animated
      ? {}
      : { transform: `translate(-50%, -50%) rotate(${staticAngle}deg)` }),
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      <div
        className={`absolute left-1/2 top-1/2 ${animated ? 'animate-fade-bg' : ''}`}
        style={layerStyle}
      />
    </div>
  )
}
