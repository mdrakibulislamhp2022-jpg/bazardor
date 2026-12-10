"use client";

import { useMemo, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import type { Product } from "@/lib/types";
import ProductGrid from "./ProductGrid";

type SortKey = "default" | "asc" | "desc";

export default function SortableProducts({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<SortKey>("default");

  // দাম সংখ্যা হিসেবে সাজানো হচ্ছে (লেখা হিসেবে নয়)
  const sorted = useMemo(() => {
    const list = [...products];
    if (sort === "asc") list.sort((a, b) => a.today - b.today);
    if (sort === "desc") list.sort((a, b) => b.today - a.today);
    return list;
  }, [products, sort]);

  return (
    <>
      <div className="mb-5 flex items-center justify-end gap-2">
        <label htmlFor="sort" className="text-sm font-medium text-gray-700">
          সাজান:
        </label>
        <div className="relative">
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="appearance-none rounded-lg border border-green-200 bg-white py-2 pl-3 pr-9 text-sm shadow-sm focus:border-green-500 focus:outline-none"
          >
            <option value="default">ডিফল্ট</option>
            <option value="asc">দাম: কম থেকে বেশি</option>
            <option value="desc">দাম: বেশি থেকে কম</option>
          </select>
          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
      </div>
      <ProductGrid products={sorted} />
    </>
  );
}