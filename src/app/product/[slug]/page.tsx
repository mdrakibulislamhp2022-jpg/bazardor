import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getProduct } from "@/lib/api";
import { changeInfo, formatPrice, toBn, unitLabel } from "@/lib/bangla";
import type { Market, Product } from "@/lib/types";
import NotFoundView from "@/components/NotFoundView";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  // লগইন না থাকলে সাইন ইন পেজে পাঠানো হবে
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect(`/signin?redirect=${encodeURIComponent(`/product/${rawSlug}`)}`);
  }

  let product: Product | undefined;
  try {
    product = await getProduct(slug);
  } catch {}

  if (!product) {
    return <NotFoundView message="এই পণ্যটি খুঁজে পাওয়া যায়নি।" />;
  }

  const markets = product.markets ?? [];
  const minPrice = markets.length
    ? Math.min(...markets.map((m) => m.min))
    : product.today;
  const maxPrice = markets.length
    ? Math.max(...markets.map((m) => m.max))
    : product.today;
  const avgPrice = markets.length
    ? Math.round(
        markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) / markets.length
      )
    : product.today;

  // বিভাগ ধরে বাজার সাজানো
  const byDivision = new Map<string, Market[]>();
  for (const m of markets) {
    byDivision.set(m.division, [...(byDivision.get(m.division) ?? []), m]);
  }

  const c = changeInfo(product.change.pct);
  const description =
    product.description ||
    `${product.nameBn}-এর আজকের বাজারদর, দেশের বিভিন্ন বিভাগের বাজারের তথ্যের ভিত্তিতে।`;

  const history = [
    { label: "গতকাল", value: product.yesterday },
    { label: "গত সপ্তাহ", value: product.lastWeek },
    { label: "গত মাস", value: product.lastMonth },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="mb-4 inline-block text-sm text-green-700 hover:underline">
        ← হোমে ফিরে যান
      </Link>

      {/* ওপরের সারসংক্ষেপ */}
      <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-green-50 text-6xl">
            {product.image}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">{product.nameBn}</h1>
            <p className="mt-1 text-gray-600">{description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <Link
                href={`/category/${product.category}`}
                className="rounded-full bg-green-100 px-3 py-1 font-medium text-green-700 hover:bg-green-200"
              >
                {product.categoryIcon} {product.categoryNameBn}
              </Link>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {unitLabel(product.unit)}
              </span>
              <span className={`rounded-full px-3 py-1 font-semibold ${c.color}`}>
                {c.text}
              </span>
            </div>
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-gray-500">আজকের দাম</p>
            <p className="text-3xl font-bold text-green-700">
              {formatPrice(product.today)}
            </p>
          </div>
        </div>
      </div>

      {/* দামের সারসংক্ষেপ */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-green-100 bg-white p-5">
          <p className="text-sm text-gray-500">সর্বনিম্ন দাম</p>
          <p className="mt-1 text-2xl font-bold text-green-700">
            {formatPrice(minPrice)}
          </p>
        </div>
        <div className="rounded-2xl border border-red-100 bg-white p-5">
          <p className="text-sm text-gray-500">সর্বোচ্চ দাম</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {formatPrice(maxPrice)}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">গড় দাম</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {formatPrice(avgPrice)}
          </p>
        </div>
      </div>

      {/* আগের দামের তুলনা */}
      <div className="mt-4 grid grid-cols-3 gap-4">
        {history.map((h) => (
          <div key={h.label} className="rounded-2xl bg-green-50 p-4 text-center">
            <p className="text-xs text-gray-500">{h.label}</p>
            <p className="font-semibold text-gray-900">{formatPrice(h.value)}</p>
          </div>
        ))}
      </div>

      {/* বাজারভিত্তিক দাম */}
      <h2 className="mb-4 mt-10 text-2xl font-bold text-gray-900">
        বাজারভিত্তিক আজকের দাম
      </h2>

      {markets.length === 0 ? (
        <p className="text-gray-600">বাজারের তথ্য পাওয়া যায়নি।</p>
      ) : (
        <div className="space-y-6">
          {Array.from(byDivision.entries()).map(([division, list]) => (
            <div key={division}>
              <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-green-800">
                📍 {division} বিভাগ
                <span className="text-sm font-normal text-gray-500">
                  ({toBn(list.length)}টি বাজার)
                </span>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((m) => (
                  <div
                    key={m.market}
                    className="rounded-xl border border-green-100 bg-white p-4"
                  >
                    <p className="font-medium text-gray-900">{m.market}</p>
                    <div className="mt-2 flex justify-between text-sm">
                      <span className="text-green-700">
                        সর্বনিম্ন: {formatPrice(m.min)}
                      </span>
                      <span className="text-red-600">
                        সর্বোচ্চ: {formatPrice(m.max)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}