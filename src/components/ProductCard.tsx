import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice, unitLabel, changeInfo } from "@/lib/bangla";

export default function ProductCard({ product }: { product: Product }) {
  const c = changeInfo(product.change.pct);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block rounded-2xl border border-green-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-4xl">
        {product.image}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-700">
        {product.nameBn}
      </h3>
      <p className="mb-3 text-sm text-gray-500">{unitLabel(product.unit)}</p>
      <div className="flex items-end justify-between gap-2 border-t border-gray-100 pt-3">
        <div>
          <p className="text-xs text-gray-500">আজকের দাম</p>
          <p className="text-lg font-bold text-gray-900">
            {formatPrice(product.today)}
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.color}`}
        >
          {c.text}
        </span>
      </div>
    </Link>
  );
}