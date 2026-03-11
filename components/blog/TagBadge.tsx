import Link from "next/link"
import { Badge } from "@/components/ui/badge"

interface TagBadgeProps {
  tag: string
  variant?: "default" | "secondary" | "destructive" | "outline"
}

export function TagBadge({ tag, variant = "secondary" }: TagBadgeProps) {
  return (
    <Badge variant={variant} render={<Link href={`/tags/${tag}`} />}>
      {tag}
    </Badge>
  )
}
