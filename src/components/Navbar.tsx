import Link from "next/link";
import { getCategories } from "@/lib/api";
import type { Category } from "@/lib/types";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import BanglaDate from "./BanglaDate";

export default async function Navbar() {
  let categories: Category[] = [];
  try {
    categories = await getCategories();
  } catch {}

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="leading-tight">
            <div className="text-xl font-bold text-green-700 sm:text-2xl">
              🛒 বাজার দর
            </div>
            <BanglaDate />
          </Link>
          <AuthButtons />
        </div>
        <NavLinks categories={categories} />
      </div>
    </header>
  );
}