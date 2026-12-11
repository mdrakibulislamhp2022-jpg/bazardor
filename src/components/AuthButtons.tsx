"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function AuthButtons() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  async function handleSignOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("সফলভাবে সাইন আউট হয়েছে");
          router.push("/");
          router.refresh();
        },
      },
    });
  }

  if (isPending) {
    return <div className="h-9 w-28 animate-pulse rounded-lg bg-gray-200" />;
  }

  if (session?.user) {
    const user = session.user;
    return (
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="flex items-center gap-2 rounded-full border border-green-200 bg-white py-1 pl-1 pr-3 hover:bg-green-50"
        >
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className="h-8 w-8 rounded-full" />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </span>
          )}
          <span className="hidden max-w-28 truncate text-sm font-medium sm:block">
            {user.name}
          </span>
        </div>
        <ul
          tabIndex={0}
          className="menu dropdown-content z-50 mt-2 w-52 rounded-xl border border-green-100 bg-white p-2 shadow"
        >
          <li className="px-3 py-1 text-xs text-gray-500">{user.email}</li>
          <li>
            <Link href="/profile">আমার প্রোফাইল</Link>
          </li>
          <li>
            <button onClick={handleSignOut} className="text-red-600">
              সাইন আউট
            </button>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/signin" className="btn btn-outline btn-success btn-sm sm:btn-md">
        সাইন ইন
      </Link>
      <Link href="/signup" className="btn btn-success btn-sm text-white sm:btn-md">
        সাইন আপ
      </Link>
    </div>
  );
}