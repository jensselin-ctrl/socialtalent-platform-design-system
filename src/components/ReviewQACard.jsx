/**
 * ReviewQACard — Read-only screening Q/A card
 * (Figma node 15257-26617 family — repeated across the Screening
 * variant of `PostReviewBlock`).
 *
 * Black-5 background card showing one screening question + the
 * candidate's captured answer in a bordered text frame. Used inside
 * `PostReviewBlock` Screening bodies in a 3-up grid (3 × 314px,
 * 24px gap, with rows wrapping). Lives alongside the in-person
 * `InPersonNotes` textarea but renders the value read-only with the
 * question as the title — no editing affordances.
 *
 *   ┌──────────────────────────────────────┐
 *   │  ✏  What are your salary expectations?│
 *   │  ┌────────────────────────────────┐  │
 *   │  │ Candidate's answer text…       │  │
 *   │  └────────────────────────────────┘  │
 *   └──────────────────────────────────────┘
 *
 * Atomic composition: thin layout primitive — the icon is
 * `EditPencilIcon` (matching `InterviewContentBlock type="myNotes"`)
 * and the answer frame is a plain bordered white box. Kept separate
 * from `InterviewContentBlock` because its title is the question
 * (variable per card), not the fixed "My notes" label.
 */

import { EditPencilIcon } from '../Icons'

export default function ReviewQACard({
  question = 'Question',
  answer = '',
  width = 314,
  fluid = false,
  className = '',
}) {
  const sizing = fluid ? 'flex-1 min-w-0' : ''
  const widthStyle = fluid ? undefined : { width }

  return (
    <div
      style={widthStyle}
      className={`bg-black-5 rounded-[5px] px-[24px] py-[16px] flex flex-col gap-[6px] items-start ${sizing} ${className}`}
    >
      <div className="flex gap-[8px] items-center w-full">
        <span className="inline-flex shrink-0 size-[20px] text-black">
          <EditPencilIcon size={20} />
        </span>
        <p className="flex-1 text-sm-strong font-demibold leading-[18px] text-black">
          {question}
        </p>
      </div>
      <div className="bg-white border border-black rounded-[8px] px-[12px] py-[8px] min-h-[120px] w-full flex-1 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
        <p className="text-sm font-regular leading-[18px] text-black">{answer}</p>
      </div>
    </div>
  )
}
