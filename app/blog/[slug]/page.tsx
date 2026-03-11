import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import {
  getAllPosts,
  getPostBySlug,
  getAdjacentPosts,
  getRelatedPosts,
  formatDate,
} from "@/lib/posts"
import { markdownToHtml } from "@/lib/mdx"
import { extractToc } from "@/lib/toc"
import { TagBadge } from "@/components/blog/TagBadge"
import { Separator } from "@/components/ui/separator"
import { ReadingProgress } from "@/components/blog/ReadingProgress"
import { TableOfContents } from "@/components/blog/TableOfContents"
import { CopyCodeButtons } from "@/components/blog/CopyCodeButtons"
import { ShareButtons } from "@/components/blog/ShareButtons"
import { Comments } from "@/components/blog/Comments"
import { RelatedPosts } from "@/components/blog/RelatedPosts"
import { AuthorBio } from "@/components/blog/AuthorBio"
import { SeriesBanner } from "@/components/blog/SeriesBanner"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      ...(post.coverImage && { images: [post.coverImage] }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const htmlContent = await markdownToHtml(post.content)
  const tocItems = extractToc(htmlContent)
  const { prev, next } = getAdjacentPosts(slug)
  const relatedPosts = getRelatedPosts(slug, post.tags)

  return (
    <>
      {/* 읽기 진행 바 */}
      <ReadingProgress />

      {/* 코드 복사 버튼 */}
      <CopyCodeButtons />

      <div className="flex gap-12">
        {/* 메인 콘텐츠 */}
        <article className="min-w-0 flex-1 space-y-8">
          {/* 커버 이미지 */}
          {post.coverImage && (
            <div className="aspect-video w-full overflow-hidden rounded-xl">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* 포스트 헤더 */}
          <header className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
            <Separator />
          </header>

          {/* 시리즈 배너 */}
          {post.series && (
            <SeriesBanner series={post.series} currentSlug={slug} />
          )}

          {/* 본문 */}
          <div
            className="prose prose-neutral dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          <Separator />

          {/* 공유 버튼 */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
            <ShareButtons title={post.title} slug={slug} />
          </div>

          <Separator />

          {/* 작성자 소개 */}
          <AuthorBio />

          {/* 이전/다음 포스트 */}
          <nav className="flex justify-between gap-4">
            <div className="flex-1">
              {prev && (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="flex flex-col items-start rounded-md p-3 hover:bg-accent transition-colors"
                >
                  <span className="text-xs text-muted-foreground">← 이전 포스트</span>
                  <span className="text-sm font-medium">{prev.title}</span>
                </Link>
              )}
            </div>
            <div className="flex-1 flex justify-end">
              {next && (
                <Link
                  href={`/blog/${next.slug}`}
                  className="flex flex-col items-end rounded-md p-3 hover:bg-accent transition-colors"
                >
                  <span className="text-xs text-muted-foreground">다음 포스트 →</span>
                  <span className="text-sm font-medium">{next.title}</span>
                </Link>
              )}
            </div>
          </nav>

          {/* 관련 포스트 */}
          {relatedPosts.length > 0 && (
            <>
              <Separator />
              <RelatedPosts posts={relatedPosts} />
            </>
          )}

          {/* 댓글 */}
          <Separator />
          <Comments />
        </article>

        {/* 사이드바: 목차 */}
        {tocItems.length > 0 && (
          <aside className="hidden xl:block">
            <TableOfContents items={tocItems} />
          </aside>
        )}
      </div>
    </>
  )
}
