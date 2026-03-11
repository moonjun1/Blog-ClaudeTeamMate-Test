import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { Post, PostMeta } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content/posts");

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  const files = fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  const posts = files
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const filePath = path.join(postsDirectory, file);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);

      return {
        slug,
        title: data.title ?? "",
        date: data.date ?? "",
        tags: data.tags ?? [],
        description: data.description ?? "",
        readingTime: readingTime(content).text,
        published: data.published ?? false,
        coverImage: data.coverImage,
        series: data.series,
        seriesOrder: data.seriesOrder,
        content,
      } satisfies Post;
    })
    .filter((post) => post.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}

export function getAllTags(): { tag: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) return { prev: null, next: null };

  const toMeta = ({ content: _, ...meta }: Post): PostMeta => meta;

  return {
    prev: index < posts.length - 1 ? toMeta(posts[index + 1]) : null,
    next: index > 0 ? toMeta(posts[index - 1]) : null,
  };
}

export function formatDate(dateString: string): string {
  return format(new Date(dateString), "yyyy년 M월 d일", { locale: ko });
}

export function getRelatedPosts(currentSlug: string, tags: string[], limit = 3): PostMeta[] {
  const posts = getAllPosts();
  const toMeta = ({ content: _, ...meta }: Post): PostMeta => meta;

  return posts
    .filter((post) => post.slug !== currentSlug)
    .map((post) => ({
      post,
      score: post.tags.filter((t) => tags.includes(t)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ post }) => toMeta(post));
}

export function getSeriesPosts(series: string): PostMeta[] {
  const posts = getAllPosts();
  const toMeta = ({ content: _, ...meta }: Post): PostMeta => meta;
  return posts
    .filter((post) => post.series === series)
    .sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0))
    .map(toMeta);
}

export function getAllSeries(): { series: string; count: number }[] {
  const posts = getAllPosts();
  const seriesMap = new Map<string, number>();
  for (const post of posts) {
    if (post.series) {
      seriesMap.set(post.series, (seriesMap.get(post.series) ?? 0) + 1);
    }
  }
  return Array.from(seriesMap.entries())
    .map(([series, count]) => ({ series, count }))
    .sort((a, b) => b.count - a.count);
}
