import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews, getNewsItem } from "@/lib/news";

type Params = { slug: string };

export function generateStaticParams() {
  return getNews().map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = getNewsItem(slug);
    return { title: item?.title ?? "News" };
  });
}

export default async function NewsArticle({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();

  return (
    <article className="page article">
      <p className="meta">{item.displayDate}</p>
      <h1>{item.title}</h1>
      <div className="body" dangerouslySetInnerHTML={{ __html: item.html }} />
      <p>
        <Link href="/news">Back to the board</Link>
      </p>
    </article>
  );
}
