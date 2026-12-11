"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";

export default function SignUpForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    let msg = "";
    if (!name) msg = "আপনার নাম লিখুন";
    else if (!email) msg = "ইমেইল দিন";
    else if (password.length < 8) msg = "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে";

    if (msg) {
      setFormError(msg);
      toast.error(msg);
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({ name, email, password });
    setLoading(false);

    if (error) {
      const m = error.message || "রেজিস্ট্রেশন করা যায়নি, আবার চেষ্টা করুন";
      setFormError(m);
      toast.error(m);
      return;
    }

    toast.success("রেজিস্ট্রেশন সফল! এবার সাইন ইন করুন।");
    router.push("/signin");
  }

  async function social(provider: "google" | "github") {
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: "/",
    });
    if (error) toast.error(error.message || "সোশ্যাল লগইন করা যায়নি");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-1 text-2xl font-bold text-gray-900">সাইন আপ</h1>
        <p className="mb-6 text-sm text-gray-600">নতুন অ্যাকাউন্ট খুলুন</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="name">
              নাম
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="আপনার নাম"
              className="input input-bordered w-full bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="email">
              ইমেইল
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="input input-bordered w-full bg-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="password">
              পাসওয়ার্ড
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="কমপক্ষে ৮ অক্ষর"
              className="input input-bordered w-full bg-white"
            />
          </div>

          {formError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-success w-full text-white"
          >
            {loading ? "অপেক্ষা করুন..." : "রেজিস্টার করুন"}
          </button>
        </form>

        <div className="divider text-xs text-gray-400">অথবা</div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => social("google")}
            className="btn btn-outline w-full"
          >
            <FcGoogle size={20} /> Google দিয়ে সাইন আপ
          </button>
          <button
            type="button"
            onClick={() => social("github")}
            className="btn btn-outline w-full"
          >
            <FaGithub size={20} /> GitHub দিয়ে সাইন আপ
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          আগে থেকেই অ্যাকাউন্ট আছে?{" "}
          <Link href="/signin" className="font-semibold text-green-700 hover:underline">
            সাইন ইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
}