import type { Category, Product } from "./types";

const URLS = [
  "https://openapi.programming-hero.com/api/bazardor",
  "https://api.api-store.workers.dev/api/bazardor",
  "https://api.abcz.workers.dev/api/bazardor",
];

// একটা URL কাজ না করলে পরেরটা চেষ্টা করবে
async function fetchJson(path: string) {
  for (const base of URLS) {
    try {
      const res = await fetch(base + path, { next: { revalidate: 300 } });
      if (res.ok) return await res.json();
    } catch {
      // পরের URL-এ যাও
    }
  }
  throw new Error("API থেকে ডেটা আনা যায়নি");
}

export async function getProducts(): Promise<Product[]> {
  const data = await fetchJson("/products");
  if (Array.isArray(data)) return data;
  return data.data ?? data.products ?? [];
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

// ক্যাটাগরি পণ্যের ডেটা থেকেই বানানো হচ্ছে
export async function getCategories(): Promise<Category[]> {
  const products = await getProducts();
  const seen = new Map<string, Category>();
  for (const p of products) {
    if (!seen.has(p.category)) {
      seen.set(p.category, {
        slug: p.category,
        nameBn: p.categoryNameBn,
        icon: p.categoryIcon,
      });
    }
  }
  return Array.from(seen.values());
}