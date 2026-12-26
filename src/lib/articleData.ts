export interface ArticleParagraph {
  text: string;
  style: string;
}

type ArticleData = Record<string, { paragraphs: ArticleParagraph[] }>;

let cache: ArticleData | null = null;

export const getCachedArticles = () => cache;

export async function loadArticles(): Promise<ArticleData> {
  if (!cache) {
    const res = await fetch("/articles_extracted.json");
    cache = (await res.json()) as ArticleData;
  }
  return cache;
}
