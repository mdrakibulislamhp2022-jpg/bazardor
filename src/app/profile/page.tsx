import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    redirect("/signin?redirect=%2Fprofile");
  }

  const user = session.user;

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      <div className="rounded-3xl border border-green-100 bg-white p-8 text-center shadow-sm">
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt={user.name}
            className="mx-auto mb-4 h-24 w-24 rounded-full object-cover"
          />
        ) : (
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-green-600 text-4xl font-bold text-white">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
        )}

        <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
        <p className="mb-6 text-gray-600">{user.email}</p>

        <div className="mb-6 space-y-2 rounded-2xl bg-green-50 p-4 text-left text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">নাম</span>
            <span className="font-medium text-gray-900">{user.name}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">ইমেইল</span>
            <span className="break-all font-medium text-gray-900">
              {user.email}
            </span>
          </div>
        </div>

        <Link href="/profile/update" className="btn btn-success text-white">
          ✏️ তথ্য আপডেট করুন
        </Link>
      </div>
    </section>
  );
}