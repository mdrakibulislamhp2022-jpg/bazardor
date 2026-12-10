import Link from "next/link";

export default function NotFoundView({
  message = "দুঃখিত, আপনি যে পেজটি খুঁজছেন তা পাওয়া যায়নি।",
}: {
  message?: string;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <div className="mb-4 text-7xl">🛒</div>
      <h1 className="mb-2 text-5xl font-bold text-green-700">৪০৪</h1>
      <p className="mb-6 text-gray-600">{message}</p>
      <Link href="/" className="btn btn-success text-white">
        হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}