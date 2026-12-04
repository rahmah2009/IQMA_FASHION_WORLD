"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";

const statuses = [
  ["received", "Received"],
  ["processing", "Processing"],
  ["shipped", "Shipped"],
  ["delivered", "Delivered"],
];

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/login");
      return;
    }
    let active = true;
    Promise.all([apiRequest("/api/auth/me/"), apiRequest("/api/orders/my-orders/")])
      .then(([profile, history]) => {
        if (!active) return;
        setUser(profile.user);
        setOrders(Array.isArray(history) ? history : []);
        localStorage.setItem("iqma_user", JSON.stringify(profile.user));
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Please sign in again.");
        localStorage.removeItem("iqma_token");
        localStorage.removeItem("iqma_user");
        router.replace("/login");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  const counts = useMemo(() => ({
    total: orders.length,
    ...Object.fromEntries(statuses.map(([key]) => [key, orders.filter((order) => order.status === key).length])),
  }), [orders]);

  async function logout() {
    try { await apiRequest("/api/auth/logout/", { method: "POST" }); } catch {}
    localStorage.removeItem("iqma_token");
    localStorage.removeItem("iqma_user");
    window.dispatchEvent(new Event("iqma-auth-changed"));
    router.push("/");
  }

  if (loading) return <div className="px-6 py-24 text-center text-sm text-charcoal/60">Loading your account...</div>;

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-plum p-7 text-white sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-white/70">Customer dashboard</p>
            <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">Welcome, {user?.first_name || user?.username || "Customer"}</h1>
            <p className="mt-3 text-sm text-white/75">Manage your IQMA orders and account details.</p>
          </div>
          <button onClick={logout} className="border border-white/40 px-4 py-2 text-sm text-white hover:bg-white/10">Sign out</button>
        </div>
        <Link href="/collections" className="mt-6 inline-block rounded-full bg-champagne px-5 py-3 text-sm font-medium text-charcoal">Explore collections</Link>
      </section>

      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

      <section>
        <h2 className="mb-5 text-xl font-semibold text-plum">Order overview</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[["Total orders", counts.total], ...statuses.map(([key, label]) => [label, counts[key]])].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-cream bg-white p-5">
              <p className="text-2xl font-semibold text-plum">{value}</p>
              <p className="mt-1 text-sm text-charcoal/60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-cream bg-white p-6 sm:p-7">
        <h2 className="text-xl font-semibold text-plum">Your orders</h2>
        {orders.length === 0 ? (
          <div className="mt-6 rounded-xl bg-background px-5 py-10 text-center">
            <p className="font-medium text-plum">No orders yet</p>
            <p className="mt-2 text-sm text-charcoal/60">Your purchases will appear here after checkout.</p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <article key={order.id} className="border border-plum/10 p-5">
                <div className="flex flex-wrap justify-between gap-3">
                  <div><p className="font-semibold text-plum">{order.order_number}</p><p className="mt-1 text-xs text-charcoal/60">{new Date(order.created_at).toLocaleDateString("en-NG")}</p></div>
                  <span className="h-fit bg-cream px-3 py-1 text-xs capitalize text-plum">{order.status}</span>
                </div>
                <p className="mt-3 text-sm text-charcoal/70">{order.items?.length || 0} item(s)</p>
                <p className="mt-2 font-semibold text-plum">₦{Number(order.total).toLocaleString("en-NG")}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
