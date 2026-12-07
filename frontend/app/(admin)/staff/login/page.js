"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { apiRequest } from "@/services/api";

export default function StaffLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await apiRequest("/api/auth/login/", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (!result.user?.is_staff && !result.user?.is_superuser) {
        setError("This account does not have staff access. Please use an authorised staff account.");
        return;
      }

      localStorage.setItem("iqma_token", result.token);
      localStorage.setItem("iqma_user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("iqma-auth-changed"));
      const requestedPath = new URLSearchParams(window.location.search).get("next");
      router.replace(
        requestedPath && requestedPath.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : "/admin"
      );
    } catch (err) {
      setError(err.message || "Unable to sign in. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#f8f3f1] px-5 py-16">
      <section className="w-full max-w-md rounded-2xl border border-[#512b3a]/10 bg-white p-7 shadow-sm sm:p-10">
        <Link href="/" className="text-xs font-medium uppercase tracking-[0.25em] text-[#987080]">
          IQMA Fashion World
        </Link>
        <div className="mt-8 grid h-12 w-12 place-items-center rounded-full bg-[#f5f0ec] text-[#512b3a]">
          <ShieldCheck size={23} />
        </div>
        <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-[#987080]">Private workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-[#512b3a]">Staff sign in</h1>
        <p className="mt-3 text-sm leading-6 text-[#292522]/65">
          Sign in with your authorised IQMA staff account to manage the store.
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="staff-username" className="mb-2 block text-sm font-medium text-[#512b3a]">
              Username or email
            </label>
            <input
              id="staff-username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={form.username}
              onChange={(event) => setForm({ ...form, username: event.target.value })}
              className="w-full rounded-xl border border-[#512b3a]/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#987080] focus:ring-2 focus:ring-[#987080]/15"
            />
          </div>

          <div>
            <label htmlFor="staff-password" className="mb-2 block text-sm font-medium text-[#512b3a]">
              Password
            </label>
            <div className="relative">
              <input
                id="staff-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                className="w-full rounded-xl border border-[#512b3a]/20 bg-white px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#987080] focus:ring-2 focus:ring-[#987080]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 grid w-12 place-items-center text-[#987080]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-[#512b3a] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#67394b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Signing in..." : "Sign in to staff workspace"}
          </button>
        </form>

        <p className="mt-7 border-t border-[#512b3a]/10 pt-5 text-center text-xs text-[#292522]/50">
          Authorised staff only · <Link href="/" className="text-[#987080] underline underline-offset-4">Return to storefront</Link>
        </p>
      </section>
    </main>
  );
}
