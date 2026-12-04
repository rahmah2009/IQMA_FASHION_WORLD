"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await apiRequest("/api/auth/login/", { method: "POST", body: JSON.stringify(form) });
      localStorage.setItem("iqma_token", result.token);
      localStorage.setItem("iqma_user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("iqma-auth-changed"));
      const requestedPath = new URLSearchParams(window.location.search).get("next");
      router.push(requestedPath && requestedPath.startsWith("/") && !requestedPath.startsWith("//") ? requestedPath : "/account");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="min-h-[70vh] bg-background px-6 py-20">
      <div className="mx-auto max-w-md bg-cream p-8 sm:p-10">
        <p className="text-xs uppercase tracking-[0.25em] text-mauve">Welcome back</p>
        <h1 className="mt-3 text-3xl font-semibold text-plum">Sign in to IQMA</h1>
        <p className="mt-3 text-sm leading-6 text-charcoal/65">Sign in before checkout so your orders are saved to your account.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div><label htmlFor="username" className="mb-2 block text-sm text-plum">Username or email</label><input id="username" autoComplete="username" required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum" /></div>
          <div><label htmlFor="password" className="mb-2 block text-sm text-plum">Password</label><input id="password" type="password" autoComplete="current-password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum" /></div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="w-full bg-plum px-6 py-3 text-sm font-medium text-white disabled:opacity-60">{busy ? "Signing in..." : "Sign in"}</button>
        </form>
        <p className="mt-6 text-sm text-charcoal/70">New to IQMA? <Link href={`/register${typeof window !== "undefined" ? window.location.search : ""}`} className="font-medium text-mauve underline">Create an account</Link></p>
      </div>
    </section>
  );
}
