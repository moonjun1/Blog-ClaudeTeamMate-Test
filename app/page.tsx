import Link from "next/link"
import { getAllPosts, getAllTags } from "@/lib/posts"
import { PostCard } from "@/components/blog/PostCard"
import { TagBadge } from "@/components/blog/TagBadge"

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3)
  const tags = getAllTags().slice(0, 12)

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="space-y-4 py-10">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">xl8.ai</h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          개발 경험과 기술적 인사이트를 공유하는 개발자 블로그입니다.
          Next.js, TypeScript, 그리고 현대적인 웹 개발을 다룹니다.
        </p>
        <div className="flex gap-3 pt-2">
          <Link href="/blog" className="inline-flex items-center justify-center rounded-lg px-3 h-8 text-sm font-medium bg-primary text-primary-foreground transition-colors hover:bg-primary/80">
            모든 포스트 보기
          </Link>
          <Link href="/about" className="inline-flex items-center justify-center rounded-lg px-3 h-8 text-sm font-medium border border-border bg-background transition-colors hover:bg-muted">
            소개
          </Link>
        </div>
      </section>

      {/* Latest posts */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">최신 포스트</h2>
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            전체 보기 →
          </Link>
        </div>
        {posts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} {...post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">아직 포스트가 없습니다.</p>
        )}
      </section>

      {/* Tags */}
      {tags.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">태그</h2>
          <div className="flex flex-wrap gap-2">
            {tags.map(({ tag }) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
