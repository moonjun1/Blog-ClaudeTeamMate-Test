import Link from "next/link"
import { Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t py-6">
      <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 px-4 text-sm text-muted-foreground">
        <span>&copy; 2026 xl8.ai &middot; Built with Next.js &amp; Shadcn</span>
        <Link
          href="https://github.com/xl8-ai"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground"
          aria-label="GitHub"
        >
          <Github className="size-4" />
        </Link>
      </div>
    </footer>
  )
}
