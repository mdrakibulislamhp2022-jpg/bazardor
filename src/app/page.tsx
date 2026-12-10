import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="সব-পণ্য" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-10">
        <h2 className="text-2xl font-bold">সব পণ্য</h2>
        <p className="text-gray-600">পণ্যের কার্ড পরের ধাপে আসছে।</p>
      </section>
    </>
  );
}