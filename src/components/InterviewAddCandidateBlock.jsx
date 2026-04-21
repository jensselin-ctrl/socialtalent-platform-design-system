/**
 * InterviewAddCandidateBlock — "Add candidate" form stage
 *
 * Used inside the Launch-interview popup (Figma node 16399-43790).
 * Back button in the top-left, a candidate name input, an optional
 * profile-link input, and a filled emerald "Add candidate" CTA with a
 * plus icon at the bottom centre.
 *
 * Note: inputs match the Figma spec here (12px Medium label + 42px
 * bordered 14px DemiBold field) rather than reusing the platform-wide
 * `TextInput`, whose label is 16px — keeping the popup compact.
 *
 * Props
 *   name             string  — controlled value of the Candidate field
 *   onNameChange     function — `(next: string) => void`
 *   link             string  — controlled value of the profile-link field
 *   onLinkChange     function — `(next: string) => void`
 *   namePlaceholder  string  — default: "Ex (Anna Brightlight)"
 *   linkPlaceholder  string  — default Figma LinkedIn example
 *   linkLabel        string  — default: "Link to ATS profile, CV, Linkedin profile (Optional)"
 *   onBack           function — called when back button is clicked
 *   onAdd            function — `({ name, link }) => void` when CTA clicked
 *   className        string
 *
 * Fixed 390px wide — matches the other Launch-interview content blocks.
 */

import { useState } from 'react'
import { ArrowLeftIcon, AddIcon } from '../Icons'

function LabelledInput({ label, value, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-[8px] w-full">
      <label className="text-xs-semi font-medium text-black leading-[14px]">
        {label}
      </label>
      <div
        className={[
          'flex items-center h-[42px] w-full',
          'bg-white border border-black rounded-[4px]',
          'shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]',
          'px-[12px] py-[8px] overflow-hidden',
        ].join(' ')}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={[
            'w-full bg-transparent outline-none border-none p-0',
            'text-sm-strong font-demibold text-black leading-[18px]',
            'placeholder:text-black-50 placeholder:font-demibold',
            'caret-black',
          ].join(' ')}
        />
      </div>
    </div>
  )
}

export default function InterviewAddCandidateBlock({
  name: controlledName,
  onNameChange,
  link: controlledLink,
  onLinkChange,
  namePlaceholder = 'Ex (Anna Brightlight)',
  linkPlaceholder = 'Ex (https://www.linkedin.com/Anna_Brightlight/)',
  nameLabel = 'Candidate',
  linkLabel = 'Link to ATS profile, CV, Linkedin profile (Optional)',
  onBack,
  onAdd,
  className = '',
}) {
  // Dual controlled/uncontrolled — omit value props to let the block
  // manage its own state during demos and simple flows.
  const [internalName, setInternalName] = useState('')
  const [internalLink, setInternalLink] = useState('')
  const name = controlledName ?? internalName
  const link = controlledLink ?? internalLink

  const handleName = (v) => {
    if (controlledName === undefined) setInternalName(v)
    onNameChange?.(v)
  }
  const handleLink = (v) => {
    if (controlledLink === undefined) setInternalLink(v)
    onLinkChange?.(v)
  }

  return (
    <div
      className={[
        'flex flex-col gap-[40px] items-center w-[390px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex flex-col gap-[24px] items-start w-full">
        {/* Back button */}
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className={[
            'flex items-center justify-center size-[30px]',
            'bg-white border border-ocean rounded-[4px]',
            'hover:bg-frost transition-colors',
          ].join(' ')}
        >
          <ArrowLeftIcon size={12} className="text-black" />
        </button>

        {/* Form fields */}
        <div className="flex flex-col gap-[24px] items-start w-full">
          <LabelledInput
            label={nameLabel}
            value={name}
            onChange={handleName}
            placeholder={namePlaceholder}
          />
          <LabelledInput
            label={linkLabel}
            value={link}
            onChange={handleLink}
            placeholder={linkPlaceholder}
          />
        </div>
      </div>

      {/* Filled "Add candidate" CTA */}
      <button
        type="button"
        onClick={() => onAdd?.({ name, link })}
        className={[
          'flex items-center justify-center gap-[12px]',
          'bg-emerald rounded-[4px] px-[16px] py-[8px]',
          'text-xs-strong font-demibold text-white leading-[14px] whitespace-nowrap',
          'hover:bg-leaf transition-colors',
        ].join(' ')}
      >
        Add candidate
        <AddIcon size={12} className="text-white" />
      </button>
    </div>
  )
}
