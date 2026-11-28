import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export type NewsItem = {
  slug: string;
  title: string;
  summary: string;
  displayDate: string;
  order: number;
  html: string;
};

const newsDir = path.join(process.cwd(), "content", "news");

marked.setOptions({ gfm: true });

export function getNews(): NewsItem[] {
  return fs
    .readdirSync(newsDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(newsDir, file), "utf8");
      const parsed = matter(raw);
      const html = marked.parse(parsed.content, { async: false }) as string;
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(parsed.data.title),
        summary: String(parsed.data.summary),
        displayDate: String(parsed.data.displayDate),
        order: Number(parsed.data.order),
        html,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getNewsItem(slug: string): NewsItem | undefined {
  return getNews().find((item) => item.slug === slug);
}
