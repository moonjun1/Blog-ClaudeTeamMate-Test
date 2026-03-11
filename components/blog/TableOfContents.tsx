"use client"
import { useEffect, useState } from "react"
import type { TocItem } from "@/lib/toc"
import { cn } from "@/lib/utils"

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    if (items.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: "0px 0px -70% 0px" }
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  return (
    <nav className="hidden xl:block sticky top-20 w-56 shrink-0 self-start">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        목차
      </p>
      <ul className="space-y-1.5 text-sm">
        {items.map(({ id, text, level }) => (
          <li key={id} className={level === 3 ? "pl-4" : ""}>
            <a
              href={`#${id}`}
              className={cn(
                "block truncate transition-colors hover:text-foreground",
                activeId === id
                  ? "font-medium text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
