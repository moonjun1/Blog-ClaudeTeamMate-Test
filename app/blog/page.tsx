import { Suspense } from "react"
import { getAllPosts, getAllTags } from "@/lib/posts"
import { PostCard } from "@/components/blog/PostCard"
import { TagBadge } from "@/components/blog/TagBadge"
import { PageHeader } from "@/components/ui/PageHeader"
import { Separator } from "@/components/ui/separator"
import { SearchBar } from "@/components/blog/SearchBar"
import { Pagination } from "@/components/blog/Pagination"

export const metadata = {
  title: "Blog",
  description: "개발 경험과 기술적 인사이트를 공유합니다.",
}

const POSTS_PER_PAGE = 6

interface BlogPageProps {
  searchParams: Promise<{ q?: string; page?: string }>
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { q, page } = await searchParams
  const query = q?.toLowerCase().trim() ?? ""
  const currentPage = Math.max(1, parseInt(page ?? "1", 10))

  const allPosts = getAllPosts()
  const tags = getAllTags()

  const filtered = query
    ? allPosts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.description.toLowerCase().includes(query) ||
          post.tags.some((t) => t.toLowerCase().includes(query))
      )
    : allPosts

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const posts = filtered.slice((safePage - 1) * POSTS_PER_PAGE, safePage * POSTS_PER_PAGE)

  return (
    <div className="space-y-8">
      <PageHeader title="Blog" description="개발 경험과 기술적 인사이트를 공유합니다." />

      {/* 검색 */}
      <Suspense>
        <SearchBar defaultValue={q} />
      </Suspense>

      {/* 태그 필터 */}
      {tags.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">태그로 찾기</p>
          <div className="flex flex-wrap gap-2">
            {tags.map(({ tag, count }) => (
              <span key={tag} className="flex items-center gap-1">
                <TagBadge tag={tag} />
                <span className="text-xs text-muted-foreground">({count})</span>
              </span>
            ))}
          </div>
          <Separator />
        </div>
      )}

      {/* 검색 결과 수 */}
      {query && (
        <p className="text-sm text-muted-foreground">
          &ldquo;<strong>{q}</strong>&rdquo; 검색 결과: {filtered.length}개
        </p>
      )}

      {/* 포스트 목록 */}
      {posts.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} {...post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {query ? `"${q}"에 해당하는 포스트가 없습니다.` : "아직 포스트가 없습니다."}
          </p>
        </div>
      )}

      {/* 페이지네이션 */}
      <Suspense>
        <Pagination currentPage={safePage} totalPages={totalPages} />
      </Suspense>
    </div>
  )
}
