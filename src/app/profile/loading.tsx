export default function Loading() {
  return (
    <div className="mx-auto max-w-xl animate-pulse px-4 py-12">
      <div className="rounded-3xl border border-green-100 bg-white p-8">
        <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gray-200" />
        <div className="mx-auto mb-2 h-7 w-40 rounded bg-gray-200" />
        <div className="mx-auto mb-6 h-4 w-52 rounded bg-gray-200" />
        <div className="mb-6 h-20 rounded-2xl bg-gray-200" />
        <div className="mx-auto h-10 w-40 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}