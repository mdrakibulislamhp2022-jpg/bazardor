import { getProducts } from "@/lib/api";
import { toBn } from "@/lib/bangla";
import type { Product } from "@/lib/types";
import NotFoundView from "@/components/NotFoundView";
import SortableProducts from "@/components/SortableProducts";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = decodeURIComponent(slug);

  let products: Product[] = [];
  try {
    products = await getProducts();
  } catch {}

  const items = products.filter((p) => p.category === category);

  if (items.length === 0) {
    return (
      <NotFoundView message="এই ক্যাটাগরিতে কোনো পণ্য পাওয়া যায়নি।" />
    );
  }

  const { categoryIcon, categoryNameBn } = items[0];

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
          {categoryIcon}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{categoryNameBn}</h1>
          <p className="text-gray-600">মোট {toBn(items.length)}টি পণ্য</p>
        </div>
      </div>
      <SortableProducts products={items} />
    </section>
  );
}