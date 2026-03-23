/**
 * ItemsPerPage — Items-per-page selector with a dropdown
 *
 * Props:
 *   value       number    — currently selected value         default: 10
 *   options     number[]  — available options                default: [10,20,30,40,50]
 *   onChange    function  — (value: number) => void
 *   className   string
 */

import { useState } from 'react'
import { DropdownArrowDownIcon, DropdownArrowUpIcon } from '../Icons'

export default function ItemsPerPage({
  value = 10,
  options = [10, 20, 30, 40, 50],
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false)

  function select(option) {
    onChange?.(option)
    setOpen(false)
  }

  return (
    <div className={['flex items-center gap-4 relative', className].filter(Boolean).join(' ')}>
      <span className="text-xs font-regular text-black whitespace-nowrap">Items</span>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className={[
            'flex items-center gap-[6px] px-[6px] py-[6px]',
            'border border-black rounded-[4px]',
            open ? 'bg-frost' : 'bg-white',
          ].join(' ')}
        >
          <span className="text-xs font-regular text-black text-center w-4 leading-none">
            {value}
          </span>
          {open
            ? <DropdownArrowUpIcon size={16} />
            : <DropdownArrowDownIcon size={16} />
          }
        </button>

        {open && (
          <div className="absolute top-full mt-1 left-0 z-10 bg-white border border-black rounded-[4px] min-w-full">
            {options.map(option => (
              <button
                key={option}
                type="button"
                onClick={() => select(option)}
                className="w-full flex items-center justify-center px-[16px] py-[6px] text-xs font-regular text-black hover:bg-pear rounded-[5px]"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
