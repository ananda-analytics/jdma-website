import type { Metadata } from "next";
import Link from "next/link";
import { getNews } from "@/lib/news";

export const metadata: Metadata = {
  title: "News and events",
};

export default function NewsPage() {
  const items = getNews();

  return (
    <div className="page">
      <header className="opening">
        <p className="kicker">News and events</p>
        <h1>The board</h1>
        <p className="lede">
          Notes carried over from the academy’s news board. Training files and
          the shared drive are on the resources page.
        </p>
      </header>
      <ul className="news-list">
        {items.map((item) => (
          <li key={item.slug}>
            <Link className="card" href={`/news/${item.slug}`}>
              <p className="meta">{item.displayDate}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
