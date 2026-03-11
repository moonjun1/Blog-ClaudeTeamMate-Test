import Link from "next/link"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { TagBadge } from "@/components/blog/TagBadge"
import { formatDate } from "@/lib/posts"

interface PostCardProps {
  slug: string
  title: string
  date: string
  tags: string[]
  description: string
  readingTime: string
  coverImage?: string
}

export function PostCard({ slug, title, date, tags, description, readingTime, coverImage }: PostCardProps) {
  return (
    <Card>
      {coverImage && (
        <img
          src={coverImage}
          alt={title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      )}
      <CardHeader>
        <CardTitle>
          <Link
            href={`/blog/${slug}`}
            className="transition-colors hover:text-primary"
          >
            {title}
          </Link>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex-wrap gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
          <time dateTime={date}>{formatDate(date)}</time>
          <span>&middot;</span>
          <span>{readingTime}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
