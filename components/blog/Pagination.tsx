"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"

interface PaginationProps {
  currentPage: number
  totalPages: number
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const searchParams = useSearchParams()

  if (totalPages <= 1) return null

  const buildHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", String(page))
    return `/blog?${params.toString()}`
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="페이지 이동">
      <Link
        href={buildHref(currentPage - 1)}
        aria-disabled={currentPage === 1}
        className={`inline-flex items-center justify-center rounded-md px-3 h-9 text-sm font-medium border transition-colors ${
          currentPage === 1
            ? "pointer-events-none opacity-40"
            : "hover:bg-accent hover:text-accent-foreground"
        }`}
      >
        ←
      </Link>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`inline-flex items-center justify-center rounded-md w-9 h-9 text-sm font-medium transition-colors ${
            page === currentPage
              ? "bg-primary text-primary-foreground"
              : "border hover:bg-accent hover:text-accent-foreground"
          }`}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildHref(currentPage + 1)}
        aria-disabled={currentPage === totalPages}
        className={`inline-flex items-center justify-center rounded-md px-3 h-9 text-sm font-medium border transition-colors ${
          currentPage === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:bg-accent hover:text-accent-foreground"
        }`}
      >
        →
      </Link>
    </nav>
  )
}
