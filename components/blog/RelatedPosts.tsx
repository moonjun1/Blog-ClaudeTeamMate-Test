import Link from "next/link"
import { PostMeta } from "@/types/post"
import { formatDate } from "@/lib/posts"
import { TagBadge } from "./TagBadge"

interface RelatedPostsProps {
  posts: PostMeta[]
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">관련 포스트</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group rounded-lg border p-4 space-y-2 hover:bg-accent transition-colors"
          >
            <h3 className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{post.description}</p>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingTime}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {post.tags.slice(0, 3).map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
