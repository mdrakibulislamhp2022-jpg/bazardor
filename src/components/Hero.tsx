export default function Hero() {
  const emojis = ["🍚", "🫘", "🥔", "🧅", "🌶️", "🐟", "🍗", "🥚", "🧄"];

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
      <div>
        <p className="mb-3 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          📊 প্রতিদিনের বাজার দর
        </p>
        <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
          আজকের বাজারে কোন পণ্যের দাম কত?
        </h1>
        <p className="mb-6 text-gray-600">
          চাল, ডাল, তেল, সবজি, মাছ-মাংস, সব নিত্যপ্রয়োজনীয় পণ্যের দাম এক জায়গায়।
          দাম বাড়ল না কমল, দেখে নিন এক নজরে।
        </p>
        <a href="#সব-পণ্য" className="btn btn-success text-white btn-sm sm:btn-md">
          সব পণ্যের দাম দেখুন ↓
        </a>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-3xl bg-linear-to-br from-green-100 to-emerald-50 p-6 shadow-inner">
        {emojis.map((e) => (
          <div
            key={e}
            className="flex aspect-square items-center justify-center rounded-2xl bg-white text-4xl shadow sm:text-5xl"
          >
            {e}
          </div>
        ))}
      </div>
    </section>
  );
}