import { getAllTags } from "@/lib/posts"
import { TagBadge } from "@/components/blog/TagBadge"
import { PageHeader } from "@/components/ui/PageHeader"

export const metadata = {
  title: "Tags",
  description: "모든 태그 목록",
}

export default function TagsPage() {
  const tags = getAllTags()

  return (
    <div className="space-y-8">
      <PageHeader title="Tags" description="태그로 포스트를 찾아보세요." />
      {tags.length > 0 ? (
        <div className="flex flex-wrap gap-3">
          {tags.map(({ tag, count }) => (
            <span key={tag} className="flex items-center gap-1.5">
              <TagBadge tag={tag} />
              <span className="text-sm text-muted-foreground">({count})</span>
            </span>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground">태그가 없습니다.</p>
      )}
    </div>
  )
}
