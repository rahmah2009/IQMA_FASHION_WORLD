"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", email: "", password: "", password_confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await apiRequest("/api/auth/register/", { method: "POST", body: JSON.stringify(form) });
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
        <p className="text-xs uppercase tracking-[0.25em] text-mauve">Join IQMA</p>
        <h1 className="mt-3 text-3xl font-semibold text-plum">Create your account</h1>
        <p className="mt-3 text-sm leading-6 text-charcoal/65">Create an account to keep your orders together and view their progress.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          {[
            ["username", "Username", "text"],
            ["email", "Email address", "email"],
            ["password", "Password", "password"],
            ["password_confirm", "Confirm password", "password"],
          ].map(([name, label, type]) => (
            <div key={name}><label htmlFor={name} className="mb-2 block text-sm text-plum">{label}</label><input id={name} name={name} type={type} autoComplete={name.includes("password") ? (name === "password" ? "new-password" : "new-password") : name} required minLength={name.includes("password") ? 8 : undefined} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum" /></div>
          ))}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="w-full bg-plum px-6 py-3 text-sm font-medium text-white disabled:opacity-60">{busy ? "Creating account..." : "Create account"}</button>
        </form>
        <p className="mt-6 text-sm text-charcoal/70">Already registered? <Link href={`/login${typeof window !== "undefined" ? window.location.search : ""}`} className="font-medium text-mauve underline">Sign in</Link></p>
      </div>
    </section>
  );
}
