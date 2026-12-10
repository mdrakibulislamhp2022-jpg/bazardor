import { getProducts } from "@/lib/api";
import { toBn, unitLabel, changeInfo } from "@/lib/bangla";
import type { Product } from "@/lib/types";

export default async function Ticker() {
  let products: Product[] = [];
  try {
    products = await getProducts();
  } catch {}
  if (!products.length) return null;

  const colors = {
    up: "text-green-600",
    down: "text-red-600",
    flat: "text-gray-500",
  };

  return (
    <div className="overflow-hidden border-b border-green-100 bg-green-50 py-2 text-sm">
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 gap-8 pr-8" aria-hidden={n === 1}>
            {products.map((p) => {
              const c = changeInfo(p.change.pct);
              return (
                <span key={p.id} className="whitespace-nowrap">
                  {p.image} <b>{p.nameBn}</b> {toBn(p.today)} টাকা/
                  {unitLabel(p.unit).replace("প্রতি ", "")}{" "}
                  <span className={colors[c.dir]}>{c.text}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}