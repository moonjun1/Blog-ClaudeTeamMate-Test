import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getAllTags, getPostsByTag } from "@/lib/posts"
import { PostCard } from "@/components/blog/PostCard"
import { PageHeader } from "@/components/ui/PageHeader"

interface PageProps {
  params: Promise<{ tag: string }>
}

export async function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params
  return {
    title: `#${tag}`,
    description: `${tag} 태그의 포스트 목록`,
  }
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params
  const posts = getPostsByTag(tag)

  if (posts.length === 0) notFound()

  return (
    <div className="space-y-8">
      <PageHeader
        title={`#${tag}`}
        description={`${posts.length}개의 포스트`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} {...post} />
        ))}
      </div>
    </div>
  )
}
