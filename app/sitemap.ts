import { MetadataRoute } from "next"
import { getAllPosts, getAllTags } from "@/lib/posts"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const tags = getAllTags()

  const postUrls = posts.map((post) => ({
    url: `https://xl8.ai/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  const tagUrls = tags.map(({ tag }) => ({
    url: `https://xl8.ai/tags/${tag}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }))

  return [
    { url: "https://xl8.ai", lastModified: new Date(), priority: 1.0 },
    { url: "https://xl8.ai/blog", lastModified: new Date(), priority: 0.9 },
    { url: "https://xl8.ai/tags", lastModified: new Date(), priority: 0.6 },
    { url: "https://xl8.ai/about", lastModified: new Date(), priority: 0.4 },
    ...postUrls,
    ...tagUrls,
  ]
}
