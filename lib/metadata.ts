import { Metadata } from "next"
import { PostMeta } from "@/types/post"

const siteConfig = {
  name: "xl8.ai",
  description: "개발 경험과 기술적 인사이트를 공유하는 개발자 블로그",
  url: "https://xl8.ai",
  author: "xl8",
}

export function generateBlogMetadata(post: PostMeta): Metadata {
  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  }
}

export { siteConfig }
