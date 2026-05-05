/**
 * QuizChallengeBackground — animated quiz / challenge backdrop
 * (Figma node 1011-6341 "Quiz challenge background", 16 variants
 *  = 2 sizes × 2 colors × 4 directions).
 *
 *   variant="quiz" → Gradient 6 (frost #EBF5EB → lime #97F881)
 *                    Used for quiz / challenge surfaces.
 *   variant="ai"   → Gradient 1 (emerald #147D5C → ocean #02271F)
 *                    Used for AI-powered quiz / challenge surfaces.
 *
 * Default size presets match the Figma frames:
 *   size="normal" → 954×536
 *   size="big"    → 1195×673
 * Pass `width` / `height` to override.
 *
 * Animation — sister motion of `FadeBackground`:
 * a 150° linear gradient on a square layer (side = container
 * diagonal) rotates clockwise so the bright hot-spot orbits the
 * 4 corners (TL → TR → BR → BL) over a 16s loop. Same `fade-bg`
 * keyframe so the two backdrops feel related when used together
 * (e.g. AI variant alongside the Cara hero `FadeBackground`).
 *
 * Static frames — each Figma direction maps to one rotation
 * snapshot (matching the FadeBackground frame indexing):
 *
 *   - frame=0 (Direction 1, light TL): rotate   0°
 *   - frame=1 (Direction 2, light TR): rotate  60°
 *   - frame=2 (Direction 3, light BR): rotate 180°
 *   - frame=3 (Direction 4, light BL): rotate 240°
 *
 * Pass `animated={false}` + `frame` for static showcases —
 * same convention as `FadeBackground`, `VoiceBackgroundAnimation`,
 * `TalkingIndicator`, and `ThinkingIndicator`.
 *
 * Geometry / no-cutoff: the inner gradient layer is a square of
 * side `√(width² + height²)` (the container diagonal), absolutely
 * centred. That oversize covers the rectangular container at every
 * rotation angle so the visible gradient never reveals an empty
 * corner. `overflow-hidden` clips the layer's spillover.
 *
 * Usage:
 *   <QuizChallengeBackground />                                // default normal · quiz · animated
 *   <QuizChallengeBackground variant="ai" size="big" />        // 1195×673 emerald → ocean
 *   <QuizChallengeBackground width={1280} height={720} />
 *   <QuizChallengeBackground animated={false} frame={2} />     // static BR snapshot
 */

const FRAME_ANGLES = [0, 60, 180, 240] // TL / TR / BR / BL

const GRADIENTS = {
  quiz: 'linear-gradient(150deg, #EBF5EB 0%, #97F881 100%)',
  ai:   'linear-gradient(150deg, #147D5C 0%, #02271F 100%)',
}

const SIZE_PRESETS = {
  normal: { width: 954,  height: 536 },
  big:    { width: 1195, height: 673 },
}

export default function QuizChallengeBackground({
  variant = 'quiz',
  size = 'normal',
  width,
  height,
  animated = true,
  frame = 0,
  className = '',
}) {
  const preset = SIZE_PRESETS[size] || SIZE_PRESETS.normal
  const w = width  ?? preset.width
  const h = height ?? preset.height

  // Square layer with side = container diagonal so any rotation
  // fully inscribes the rectangular container. Ceil to avoid a
  // sub-pixel gap at the corners during animation.
  const diag = Math.ceil(Math.sqrt(w * w + h * h))

  // Static-frame transform must keep the centre-anchor translate
  // intact (the layer is positioned at `left-1/2 top-1/2` and must
  // be translated back by 50% of its own size, then rotated).
  const staticAngle = FRAME_ANGLES[Math.max(0, Math.min(FRAME_ANGLES.length - 1, frame))]

  const layerStyle = {
    width:  diag,
    height: diag,
    background: GRADIENTS[variant] || GRADIENTS.quiz,
    ...(animated
      ? {}
      : { transform: `translate(-50%, -50%) rotate(${staticAngle}deg)` }),
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{ width: w, height: h }}
    >
      <div
        className={`absolute left-1/2 top-1/2 ${animated ? 'animate-fade-bg' : ''}`}
        style={layerStyle}
      />
    </div>
  )
}
