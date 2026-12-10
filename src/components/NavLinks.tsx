"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Category } from "@/lib/types";

export default function NavLinks({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const base =
    "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition";
  const active = "bg-green-600 text-white shadow";
  const idle = "text-gray-700 hover:bg-green-100";

  return (
    <nav className="flex gap-2 overflow-x-auto pb-3">
      <Link href="/" className={`${base} ${pathname === "/" ? active : idle}`}>
        🏠 হোম
      </Link>
      {categories.map((c) => {
        const href = `/category/${c.slug}`;
        return (
          <Link
            key={c.slug}
            href={href}
            className={`${base} ${pathname === href ? active : idle}`}
          >
            {c.icon} {c.nameBn}
          </Link>
        );
      })}
    </nav>
  );
}