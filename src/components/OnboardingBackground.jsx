/**
 * OnboardingBackground — Animated gradient backdrop for login / onboarding
 *
 * Figma node 1435-21389. A full-bleed `gradient-8` (pastel ↔ frost)
 * panel whose pastel hot-spot drifts slowly across the viewport so
 * the four Figma frames (Rectangle 1557–1560) blend into a single
 * continuous "breathing" motion.
 *
 * Implementation
 *   Rather than rotating an oversized element (which introduces
 *   visible edge seams where the gradient's mid-tone crosses the
 *   viewport), we apply an **oversized repeating multi-stop linear
 *   gradient** directly to the full-bleed element and animate its
 *   `background-position`. The gradient string stacks
 *   `pastel → frost → pastel → frost` at a 140° angle with
 *   `background-size: 400% 400%`; shifting `background-position`
 *   from 0% to 100% and back produces a perfectly smooth gradient
 *   cycle with no rotation or seam artefacts.
 *
 * Props
 *   children  ReactNode — content rendered above the gradient
 *   duration  number    — animation duration in seconds (default 30).
 *                          Overrides the Tailwind animation via
 *                          inline `animationDuration`.
 *   className string    — applied to the outer wrapper. Use for
 *                          sizing (`w-screen h-screen`, `min-h-screen`,
 *                          fixed dimensions, etc.)
 *
 * Usage
 *   <OnboardingBackground className="min-h-screen">
 *     <LoginCard />
 *   </OnboardingBackground>
 */

export default function OnboardingBackground({
  children,
  duration = 30,
  className = '',
}) {
  return (
    <div
      className={[
        // `relative` to host content via z-stacking, `overflow-hidden`
        // to clip the oversized gradient's outer edges from any
        // parent that might otherwise scroll. `bg-frost` fallback
        // prevents a flash before the gradient paints.
        'relative overflow-hidden bg-frost',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Animated gradient layer — fills the wrapper, has a 4× larger
          background than the element itself so moving the position
          cycles through the pastel ↔ frost stops smoothly.
          `will-change: background-position` nudges the browser to
          use the GPU-accelerated path. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 animate-onboarding-bg will-change-[background-position]"
        style={{
          backgroundImage: 'linear-gradient(140deg, #C2F4C4 0%, #EBF5EB 50%, #C2F4C4 100%)',
          backgroundSize: '400% 400%',
          animationDuration: `${duration}s`,
        }}
      />

      {/* Content sits above the gradient via z-stacking. */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
