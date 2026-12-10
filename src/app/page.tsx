import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/SectionHeading";
import { getProducts } from "@/lib/api";
import type { Product } from "@/lib/types";

export default async function Home() {
  let products: Product[] = [];
  let failed = false;
  try {
    products = await getProducts();
  } catch {
    failed = true;
  }

  const risers = products
    .filter((p) => p.change.pct > 0)
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  const fallers = products
    .filter((p) => p.change.pct < 0)
    .sort((a, b) => a.change.pct - b.change.pct)
    .slice(0, 6);

  return (
    <>
      <Hero />

      {failed && (
        <p className="mx-auto max-w-6xl px-4 py-6 text-red-600">
          ডেটা আনা যায়নি। একটু পরে আবার চেষ্টা করুন।
        </p>
      )}

      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionHeading title="আজ দাম বেড়েছে ▲" color="text-green-700" />
        <ProductGrid products={risers} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionHeading title="আজ দাম কমেছে ▼" color="text-red-600" />
        <ProductGrid products={fallers} />
      </section>

      <section id="সব-পণ্য" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-8">
        <SectionHeading
          title="সব পণ্য"
          subtitle="নিত্যপ্রয়োজনীয় সব পণ্যের আজকের দাম এক জায়গায়।"
        />
        <ProductGrid products={products} />
      </section>
    </>
  );
}