import { getProducts } from "@/lib/api";
import { formatPrice, toBn, unitLabel, changeInfo } from "@/lib/bangla";

export default async function Home() {
  const products = await getProducts();
  const units = Array.from(new Set(products.map((p) => p.unit)));

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">মোট পণ্য: {toBn(products.length)}</h1>
      <p className="mb-4">ইউনিট: {units.join(", ")}</p>
      <ul className="space-y-2">
        {products.slice(0, 5).map((p) => (
          <li key={p.id}>
            {p.image} {p.nameBn} | {unitLabel(p.unit)} | {formatPrice(p.today)} |{" "}
            {changeInfo(p.change.pct).text}
          </li>
        ))}
      </ul>
    </main>
  );
}