"use client"
import { useState } from "react"
import { Share2, Link2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ShareButtonsProps {
  title: string
  slug: string
}

export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const url = `https://xl8.ai/blog/${slug}`
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`

  const copyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">공유하기</span>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center h-8 w-8 rounded-md border border-input bg-background hover:bg-muted transition-colors"
        aria-label="Twitter에 공유"
      >
        <Share2 className="size-4" />
      </a>
      <Button variant="outline" size="icon" onClick={copyLink} aria-label="링크 복사">
        {copied ? <Check className="size-4 text-green-500" /> : <Link2 className="size-4" />}
      </Button>
    </div>
  )
}
