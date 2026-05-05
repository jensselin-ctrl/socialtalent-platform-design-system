/**
 * QuizMaxedOutMessage — "Maxed out attempts" notice for quiz /
 * challenge (Figma node 1929-12388, 1 variant).
 *
 * 628×100 white card with a 1px stop red stroke (drawn inside via
 * `ring-1 ring-inset` per the project convention) and 10px corners.
 * Centred Montserrat Bold 16/20 message, two-line wrap inside a 548px
 * text column matching Figma. Pure presentational — no actions.
 *
 * Props:
 *   message    string | string[]   default Figma copy (2 lines)
 *   width      number              default 628
 *   className  string
 */

const DEFAULT_MESSAGE = [
  'Oops, you’ve maxed out your attempts for completing this quiz.',
  'Please watch one or more of the learning items again and see if you can soak up a little more info.',
]

export default function QuizMaxedOutMessage({
  message = DEFAULT_MESSAGE,
  width = 628,
  className = '',
}) {
  const lines = Array.isArray(message) ? message : [message]

  return (
    <div
      role="status"
      className={`relative bg-white rounded-[10px] ring-1 ring-inset ring-stop flex items-center justify-center px-[40px] py-[20px] ${className}`}
      style={{ width, height: 100 }}
    >
      <div
        className="text-center"
        style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 16,
          lineHeight: '20px',
          color: '#1D1D1B',
          width: 548,
        }}
      >
        {lines.map((line, i) => (
          <p key={i} className="leading-[20px]">{line}</p>
        ))}
      </div>
    </div>
  )
}
