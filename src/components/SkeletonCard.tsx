export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
      <div className="mb-3 h-16 w-16 rounded-2xl bg-gray-200" />
      <div className="mb-2 h-5 w-3/4 rounded bg-gray-200" />
      <div className="mb-4 h-4 w-1/3 rounded bg-gray-200" />
      <div className="flex items-end justify-between border-t border-gray-100 pt-3">
        <div className="space-y-2">
          <div className="h-3 w-16 rounded bg-gray-200" />
          <div className="h-5 w-24 rounded bg-gray-200" />
        </div>
        <div className="h-6 w-14 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}