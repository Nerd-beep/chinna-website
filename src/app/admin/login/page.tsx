"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    if (!res.ok) {
      const json = await res.json();
      setError(json.error || "Could not sign in.");
      setLoading(false);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-soft px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-[1.8rem] bg-white p-8 shadow-sm">
        <p className="text-[12px] font-semibold tracking-[0.18em]">CHINNA</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">Studio</h1>
        <p className="mt-2 text-sm text-muted-ink">Sign in to write, publish, and update the site.</p>
        <label className="mt-6 grid gap-1.5 text-sm">
          Email
          <input name="email" type="email" required className="h-11 rounded-xl border border-border px-3" />
        </label>
        <label className="mt-4 grid gap-1.5 text-sm">
          Password
          <input name="password" type="password" required minLength={8} className="h-11 rounded-xl border border-border px-3" />
        </label>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="mt-6 h-11 w-full rounded-full bg-ink text-sm font-semibold text-white">
          Sign in
        </button>
      </form>
    </div>
  );
}
