/**
 * Pagination — Page navigation with prev/next arrows and page number buttons
 *
 * Props:
 *   currentPage  number   — currently active page (1-based)    default: 1
 *   totalPages   number   — total number of pages              default: 1
 *   onChange     function — (page: number) => void
 *   className    string
 */

import { DropdownArrowLeftIcon, DropdownArrowRightIcon } from '../Icons'

function getPageRange(currentPage, totalPages) {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
  if (currentPage <= 3) {
    return [1, 2, 3, '...', totalPages]
  }
  if (currentPage >= totalPages - 2) {
    return [1, '...', totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
}

export default function Pagination({ currentPage = 1, totalPages = 1, onChange, className = '' }) {
  const pages   = getPageRange(currentPage, totalPages)
  const canPrev = currentPage > 1
  const canNext = currentPage < totalPages

  return (
    <nav aria-label="Pagination" className={`flex items-center gap-[17px] ${className}`}>

      {/* ← Prev */}
      <button
        type="button"
        onClick={() => onChange?.(currentPage - 1)}
        disabled={!canPrev}
        aria-label="Previous page"
        className={`flex items-center justify-center transition-opacity ${!canPrev ? 'opacity-30 pointer-events-none' : 'hover:opacity-60'}`}
      >
        <DropdownArrowLeftIcon size={14} />
      </button>

      {/* Page numbers */}
      <div className="flex items-center gap-2">
        {pages.map((page, i) =>
          page === '...' ? (
            <span key={`ellipsis-${i}`} className="text-sm font-regular text-black leading-[18px] select-none">
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => page !== currentPage && onChange?.(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`text-sm leading-[18px] text-black transition-opacity ${
                page === currentPage
                  ? 'font-demibold pointer-events-none'
                  : 'font-regular hover:opacity-60'
              }`}
            >
              {page}
            </button>
          )
        )}
      </div>

      {/* Next → */}
      <button
        type="button"
        onClick={() => onChange?.(currentPage + 1)}
        disabled={!canNext}
        aria-label="Next page"
        className={`flex items-center justify-center transition-opacity ${!canNext ? 'opacity-30 pointer-events-none' : 'hover:opacity-60'}`}
      >
        <DropdownArrowRightIcon size={14} />
      </button>

    </nav>
  )
}
