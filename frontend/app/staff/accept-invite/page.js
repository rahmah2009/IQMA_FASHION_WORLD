"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";

export default function AcceptStaffInvitePage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm_password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get("token") || "");
  }, []);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const result = await apiRequest("/api/auth/staff/accept-invite/", {
        method: "POST",
        body: JSON.stringify({ ...form, token }),
      });
      localStorage.setItem("iqma_token", result.token);
      localStorage.setItem("iqma_user", JSON.stringify(result.user));
      window.dispatchEvent(new Event("iqma-auth-changed"));
      setNotice(result.message || "Account created. Opening the staff dashboard…");
      router.replace("/admin");
    } catch (err) {
      setError(err.message || "This invitation could not be accepted.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f0ec] px-4 py-10 text-[#292522]">
      <section className="w-full max-w-md rounded-3xl border border-[#512b3a]/10 bg-white p-6 shadow-xl sm:p-8">
        <Link href="/" className="text-xs font-semibold uppercase tracking-[0.22em] text-[#987080]">IQMA Fashion World</Link>
        <p className="mt-8 text-xs font-medium uppercase tracking-[0.18em] text-[#987080]">Secure team access</p>
        <h1 className="mt-2 text-2xl font-semibold text-[#512b3a]">Create your staff account</h1>
        <p className="mt-2 text-sm leading-6 text-[#292522]/60">Use the email address that received this invitation. Choose your own private password.</p>
        {!token && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">The invitation link is missing its token. Ask the IQMA account owner for a fresh invitation.</p>}
        {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {notice && <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-[#512b3a]">Username<input required minLength="3" autoComplete="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 font-normal outline-none focus:border-[#987080]"/></label>
          <label className="block text-sm font-medium text-[#512b3a]">Invited email address<input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 font-normal outline-none focus:border-[#987080]"/></label>
          <label className="block text-sm font-medium text-[#512b3a]">Password<input required type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 font-normal outline-none focus:border-[#987080]"/></label>
          <label className="block text-sm font-medium text-[#512b3a]">Confirm password<input required type="password" autoComplete="new-password" value={form.confirm_password} onChange={(e) => setForm({ ...form, confirm_password: e.target.value })} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 font-normal outline-none focus:border-[#987080]"/></label>
          <button disabled={!token || loading} className="w-full rounded-xl bg-[#512b3a] px-5 py-3.5 text-sm font-semibold text-white disabled:opacity-50">{loading ? "Creating account…" : "Create my account"}</button>
        </form>
        <p className="mt-5 text-center text-xs text-[#292522]/45">Invitation links expire after 48 hours and can only be used once.</p>
      </section>
    </main>
  );
}
