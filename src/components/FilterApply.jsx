/**
 * FilterApply — Apply / Clear filter action flow
 *
 * Matches the Figma "Apply" component (node 12018-16676).
 * Represents the lifecycle of a filter action: the user applies filters,
 * sees a loading state, then can clear the applied filters.
 *
 * Props:
 *   state     'apply' | 'loading' | 'clear' | 'apply-and-clear'
 *             default: 'apply'
 *   onApply   function — called when Apply button is clicked
 *   onClear   function — called when Clear button is clicked
 *   className string
 *
 * States:
 *   apply            — single emerald "Apply" button
 *   loading          — 14px LoadSpinner inside 42px container (centered in 83px width)
 *   clear            — single ocean-bordered "Clear" button
 *   apply-and-clear  — "Apply" + "Clear" buttons side by side (24px gap)
 */

import Button from './Button'
import LoadSpinner from './LoadSpinner'

export default function FilterApply({
  state = 'apply',
  onApply,
  onClear,
  className = '',
}) {
  if (state === 'loading') {
    return (
      <div
        className={`flex items-center justify-center w-[83px] h-[42px] ${className}`}
        role="status"
      >
        <LoadSpinner size={14} />
      </div>
    )
  }

  if (state === 'clear') {
    return (
      <div className={`flex items-start ${className}`}>
        <Button variant="secondary" alt onClick={onClear}>
          Clear
        </Button>
      </div>
    )
  }

  if (state === 'apply-and-clear') {
    return (
      <div className={`flex items-start gap-[24px] ${className}`}>
        <Button variant="primary" onClick={onApply}>
          Apply
        </Button>
        <Button variant="secondary" alt onClick={onClear}>
          Clear
        </Button>
      </div>
    )
  }

  /* Default: state === 'apply' */
  return (
    <div className={`flex items-start ${className}`}>
      <Button variant="primary" onClick={onApply}>
        Apply
      </Button>
    </div>
  )
}
