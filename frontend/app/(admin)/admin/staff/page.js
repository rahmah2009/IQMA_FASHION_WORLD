"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Copy, RefreshCw, ShieldCheck, UserPlus, Users, XCircle } from "lucide-react";
import { apiRequest } from "@/services/api";

export default function StaffAccessPage() {
  const router = useRouter();
  const [data, setData] = useState({ staff: [], invitations: [] });
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("admin");
  const [inviteUrl, setInviteUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await apiRequest("/api/auth/staff/");
      setData({ staff: result.staff || [], invitations: result.invitations || [] });
    } catch (err) {
      setError(err.message || "Could not load staff accounts. Only the Super Admin can manage access.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/staff/login?next=/admin/staff");
      return;
    }
    try {
      const currentUser = JSON.parse(localStorage.getItem("iqma_user") || "null");
      setCurrentUserId(currentUser?.id ?? null);
    } catch {
      setCurrentUserId(null);
    }
    load();
  }, [load, router]);

  async function createInvitation(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    setInviteUrl("");
    try {
      const result = await apiRequest("/api/auth/staff/", {
        method: "POST",
        body: JSON.stringify({ email, role }),
      });
      setInviteUrl(result.invite_url);
      setNotice("Invitation created. Copy the private link and share it with the invited person.");
      setEmail("");
      await load();
    } catch (err) {
      setError(err.message || "Could not create invitation.");
    } finally {
      setSaving(false);
    }
  }

  async function revokeInvitation(id) {
    setError("");
    try {
      await apiRequest(`/api/auth/staff/invitations/${id}/revoke/`, { method: "POST" });
      setNotice("Invitation revoked.");
      await load();
    } catch (err) {
      setError(err.message || "Could not revoke invitation.");
    }
  }

  async function toggleAccount(user) {
    setError("");
    try {
      await apiRequest(`/api/auth/staff/${user.id}/status/`, {
        method: "PATCH",
        body: JSON.stringify({ is_active: !user.is_active }),
      });
      setNotice(`${user.username} account ${user.is_active ? "deactivated" : "activated"}.`);
      await load();
    } catch (err) {
      setError(err.message || "Could not update account.");
    }
  }

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setNotice("Invitation link copied.");
    } catch {
      setError("Copy was blocked by the browser. Select and copy the invitation link manually.");
    }
  }

  const date = (value) => value ? new Date(value).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" }) : "—";

  return (
    <main className="min-h-screen bg-[#f5f0ec] px-4 py-6 text-[#292522] sm:px-7 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/admin" className="mb-5 inline-flex items-center gap-2 text-sm text-[#987080] hover:text-[#512b3a]"><ArrowLeft size={16}/> Admin overview</Link>
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-xs font-medium uppercase tracking-[0.2em] text-[#987080]">IQMA / Security</p><h1 className="mt-2 text-2xl font-semibold text-[#512b3a] sm:text-3xl">Staff & Access</h1><p className="mt-1 text-sm text-[#292522]/60">Invite people individually and manage their access.</p></div>
          <button onClick={load} disabled={loading} className="flex items-center gap-2 rounded-xl border border-[#512b3a]/15 bg-white px-4 py-2.5 text-sm text-[#512b3a]"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button>
        </header>

        {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>}
        {notice && <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">{notice}</div>}

        <section className="mb-7 rounded-2xl border border-[#512b3a]/8 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f5f0ec] text-[#987080]"><UserPlus size={19}/></span><div><h2 className="font-semibold text-[#512b3a]">Invite a team member</h2><p className="text-sm text-[#292522]/55">The invitation is private, single-use and expires after 48 hours.</p></div></div>
          <form onSubmit={createInvitation} className="grid gap-4 sm:grid-cols-[1fr_190px_auto] sm:items-end">
            <label className="text-sm font-medium text-[#512b3a]">Email address<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="person@example.com" className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 font-normal outline-none focus:border-[#987080]"/></label>
            <label className="text-sm font-medium text-[#512b3a]">Access role<select value={role} onChange={(event) => setRole(event.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 bg-white px-3 py-3 font-normal outline-none focus:border-[#987080]"><option value="admin">Admin</option><option value="owner">Owner (Super Admin)</option></select></label>
            <button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#512b3a] px-5 py-3 text-sm font-medium text-white disabled:opacity-60">{saving ? "Creating…" : "Create invitation"}</button>
          </form>
          {inviteUrl && <div className="mt-5 rounded-xl border border-[#c5a46d]/40 bg-[#fcf9f5] p-4"><p className="text-sm font-semibold text-[#512b3a]">Private invitation link</p><p className="mt-2 break-all text-xs text-[#292522]/70">{inviteUrl}</p><button onClick={copyInvite} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#512b3a] px-4 py-2.5 text-sm text-white"><Copy size={15}/> Copy invitation link</button><p className="mt-2 text-xs text-[#8b5b32]">Share this link only with the person invited. Anyone holding it can claim the invitation using the matching email address.</p></div>}
        </section>

        <section className="mb-7 overflow-hidden rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-[#512b3a]/8 p-5"><Users size={19} className="text-[#987080]"/><div><h2 className="font-semibold text-[#512b3a]">Staff accounts</h2><p className="text-sm text-[#292522]/55">Deactivate an account to revoke its access.</p></div></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-[#faf7f5] text-xs uppercase tracking-wider text-[#292522]/50"><tr><th className="px-5 py-3">Account</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Joined</th><th className="px-5 py-3">Action</th></tr></thead><tbody className="divide-y divide-[#512b3a]/6">{data.staff.map((user) => <tr key={user.id}><td className="px-5 py-4"><p className="font-medium text-[#512b3a]">{user.username}</p><p className="mt-1 text-xs text-[#292522]/55">{user.email}</p></td><td className="px-5 py-4 capitalize">{user.role}</td><td className="px-5 py-4">{user.is_active ? "Active" : "Disabled"}</td><td className="px-5 py-4 text-xs text-[#292522]/60">{date(user.date_joined)}</td><td className="px-5 py-4"><button disabled={String(user.id) === String(currentUserId)} onClick={() => toggleAccount(user)} className="rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] disabled:opacity-40">{user.is_active ? "Deactivate" : "Activate"}</button></td></tr>)}{!loading && data.staff.length === 0 && <tr><td colSpan="5" className="px-5 py-8 text-center text-[#292522]/50">No staff accounts found.</td></tr>}</tbody></table></div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-[#512b3a]/8 p-5"><ShieldCheck size={19} className="text-[#987080]"/><div><h2 className="font-semibold text-[#512b3a]">Invitations</h2><p className="text-sm text-[#292522]/55">Pending invitations can be revoked before they are claimed.</p></div></div>
          <div className="divide-y divide-[#512b3a]/8">{data.invitations.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-5"><div><p className="font-medium text-[#512b3a]">{item.email} <span className="ml-2 text-xs font-normal capitalize text-[#987080]">{item.role}</span></p><p className="mt-1 text-xs text-[#292522]/55">{item.used ? "Claimed" : item.revoked ? "Revoked" : `Expires ${date(item.expires_at)}`}</p></div>{!item.used && !item.revoked && <button onClick={() => revokeInvitation(item.id)} className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs text-red-700"><XCircle size={14}/> Revoke</button>}</div>)}{!loading && data.invitations.length === 0 && <p className="p-8 text-center text-sm text-[#292522]/50">No invitations created yet.</p>}</div>
        </section>
        <p className="mt-6 text-xs text-[#292522]/45">IQMA Fashion World · Access controls are enforced by the backend.</p>
      </div>
    </main>
  );
}
