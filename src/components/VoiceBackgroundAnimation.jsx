/**
 * VoiceBackgroundAnimation — voice-experience hero backdrop
 * (Figma node 6092-133 "Voice experience background animation",
 * 4 variants: Start / 90 / 180 / 270).
 *
 * 400×400 ambient backdrop that sits behind the `TalkingBlock`
 * thinking state. A single soft, blurred pastel-green bloom orbits
 * the square's centre clockwise: top (Start) → right (90°) → bottom
 * (180°) → left (270°). The bloom fades to fully transparent well
 * before any edge so it never has a visible cutoff at any frame —
 * the underlying white square keeps clean straight edges throughout.
 *
 *   - Start  — bloom near the top
 *   - 90°    — bloom on the right
 *   - 180°   — bloom near the bottom
 *   - 270°   — bloom on the left
 *
 * In code we collapse the four Figma frames into one continuous
 * rotation: `animated={true}` (default) keeps the bloom layer
 * rotating at 16s/turn; pass `animated={false}` and an `angle`
 * (0 / 90 / 180 / 270) to render any of the four static frames.
 *
 * Geometry:
 *   - The bloom layer is the same size as the visible square and
 *     rotates around its own centre. Its hot-spot is anchored at
 *     `50% 30%` (just above centre, ~80px offset on the default
 *     400px size), so rotation traces a small inner orbit — far
 *     enough from the square's centre to be visible motion, close
 *     enough to keep the soft falloff entirely inside the bounds.
 *   - The radial gradient has a wide soft falloff (0% / 30% / 60% /
 *     95% stops) and is dialled to fully transparent at 95%.
 *   - On top of the gradient we apply `filter: blur(36px)` so the
 *     hot-spot reads as a *blurred* circle rather than a hard-edged
 *     gradient — matching the Figma asset where the bloom never has
 *     a perceivable edge.
 *
 * Atomic composition: pure layout primitive — no other components
 * reused. The `voice-bg` keyframe lives in `tailwind.config.js`
 * (`animate-voice-bg`) so the motion can be reused on any
 * voice-experience surface without re-declaring it.
 *
 * Usage:
 *   <div className="relative size-[400px]">
 *     <VoiceBackgroundAnimation className="absolute inset-0" />
 *     <div className="absolute inset-0 flex items-center justify-center">
 *       <TalkingBlock state="thinking" />
 *     </div>
 *   </div>
 */

export default function VoiceBackgroundAnimation({
  size = 400,
  animated = true,
  // Static-frame angle when animated={false}. Figma ships
  // 0 / 90 / 180 / 270.
  angle = 0,
  className = '',
}) {
  // Soft pastel → lime → frost bloom, anchored slightly above centre
  // so rotation traces a visible orbit. Stops chosen so the falloff
  // is entirely soft and finishes at fully transparent well inside
  // the square — combined with the CSS blur below the hot-spot reads
  // as a smooth, edge-less circle.
  // Bloom layer is rendered on a 600×600 inner div (50% larger than
  // the visible square in each axis) so its rotation inscribes the
  // 400×400 visible area at every angle — no corner gaps. The
  // hot-spot sits 80px above the layer centre (= 80px above the
  // visible square's centre), producing the canonical top → right
  // → bottom → left orbit as the layer rotates.
  const bloom =
    'radial-gradient(circle 360px at 50% calc(50% - 80px),' +
    ' rgba(151, 248, 129, 0.85) 0%,' +
    ' rgba(194, 244, 196, 0.55) 30%,' +
    ' rgba(235, 245, 235, 0.25) 65%,' +
    ' rgba(235, 245, 235, 0)    95%)'

  // Edge-fade mask. The bloom gradient itself can still have non-zero
  // alpha when it reaches the container's edge (especially at 90 /
  // 270° rotations where the hot-spot is closest to the side). We
  // apply a soft circular mask that keeps the layer fully visible in
  // the centre and fades it to transparent at the edges — so
  // whatever the bloom is doing at any frame, it always fades
  // cleanly into the underlying white. No hard cutoff at any
  // rotation, regardless of bloom radius / blur.
  // Pixel-pinned mask. The visible square's half-extent is `size/2`
  // in CSS pixels, so we anchor the mask's transparent stop exactly
  // at that distance from the layer centre. The 60% black stop
  // keeps the inner area fully opaque, then the outer 40% feathers
  // smoothly to transparent right at the container edges.
  const halfExtent = size / 2
  const edgeFade =
    `radial-gradient(circle ${halfExtent}px at 50% 50%,` +
    ' black 60%,' +
    ' transparent 100%)'

  // Heavy CSS blur on top of the gradient so the bloom reads as a
  // *blurred* circle (Figma's source asset is a Gaussian-blurred
  // shape, not a flat radial gradient).
  const layerStyle = {
    background: bloom,
    filter: 'blur(48px)',
    transformOrigin: '50% 50%',
    maskImage: edgeFade,
    WebkitMaskImage: edgeFade,
    ...(animated ? {} : { transform: `rotate(${angle}deg)` }),
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        // -inset-[size/4] makes the layer 1.5× the container in each
        // axis, centred. That oversize is enough that any rotation
        // angle still inscribes the full 400×400 visible square
        // (a square's inscribed circle on a 1.5× layer has radius
        // ≥ container's half-diagonal), so corners never reveal a
        // gap.
        className={`absolute ${animated ? 'animate-voice-bg' : ''}`}
        style={{ ...layerStyle, inset: `-${size / 4}px` }}
      />
    </div>
  )
}
