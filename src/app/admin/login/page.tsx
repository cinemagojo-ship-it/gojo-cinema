"use client";

import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FFFDF9] via-[#FFF1F4] to-[#EFF6FF] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <BrandLogo href="/" size="lg" />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-crimson">
            Owner Portal
          </p>
          <h1 className="mt-1.5 font-serif text-2xl font-bold text-ink">
            Admin Dashboard Sign In
          </h1>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-canvas px-4 py-3 text-sm text-ink focus:border-crimson focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-crimson-glow transition-colors hover:bg-crimson-dark disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                SIGN IN TO DASHBOARD
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slatecopy">
          <p>
            Configure custom credentials via{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-ink">
              ADMIN_USERNAME
            </code>{" "}
            and{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-ink">
              ADMIN_PASSWORD
            </code>{" "}
            in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-ink">
              .env.local
            </code>
            .
          </p>
          <Link
            href="/"
            className="mt-3 inline-block font-semibold text-cobalt hover:underline"
          >
            &larr; Return to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
