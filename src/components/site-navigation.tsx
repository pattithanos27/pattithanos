"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/portfolio";

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteNavigation() {
  const currentPath = normalizePath(usePathname());

  return (
    <nav className="main-navigation" aria-label="Main navigation">
      {navigation.map((item) => {
        const isCurrentPage = currentPath === normalizePath(item.href);

        return (
          <Link
            aria-current={isCurrentPage ? "page" : undefined}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
