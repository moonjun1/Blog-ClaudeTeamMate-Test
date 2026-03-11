export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  readingTime: string;
  published: boolean;
  coverImage?: string;
  series?: string;
  seriesOrder?: number;
}

export interface Post extends PostMeta {
  content: string;
}
