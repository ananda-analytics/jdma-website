"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { academy, nav } from "@/content/site";

export function SiteHeader() {
  const path = usePathname();

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link className="brand" href="/">
          {academy.name}
        </Link>
        <details className="menu">
          <summary>Menu</summary>
          <nav aria-label="Pages">
            {nav.map((item) => {
              const current =
                item.href === "/news" ? path.startsWith("/news") : path === item.href;
              return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
              >
                {item.label}
              </Link>
              );
            })}
          </nav>
        </details>
      </div>
    </header>
  );
}
