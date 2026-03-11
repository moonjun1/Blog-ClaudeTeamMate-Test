import Link from "next/link"
import { getSeriesPosts } from "@/lib/posts"
import { Badge } from "@/components/ui/badge"

interface SeriesBannerProps {
  series: string
  currentSlug: string
}

export function SeriesBanner({ series, currentSlug }: SeriesBannerProps) {
  const posts = getSeriesPosts(series)

  return (
    <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Badge variant="secondary">시리즈</Badge>
        <h3 className="font-semibold text-sm">{series}</h3>
      </div>
      <ol className="space-y-1">
        {posts.map((post, index) => (
          <li key={post.slug} className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground w-5 text-right">{index + 1}.</span>
            {post.slug === currentSlug ? (
              <span className="font-medium text-foreground">{post.title}</span>
            ) : (
              <Link
                href={`/blog/${post.slug}`}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {post.title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
