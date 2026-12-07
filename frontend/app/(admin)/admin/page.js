"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard, Package, Mail, RefreshCw, Search, LogOut,
  ShoppingBag, Clock3, Truck, Banknote, ArrowUpRight,
  Eye, Check, AlertCircle, Users,
} from "lucide-react";
import { apiRequest } from "@/services/api";

const STATUSES = [
  ["received", "Received"],
  ["processing", "Processing"],
  ["shipped", "Shipped"],
  ["delivered", "Delivered"],
  ["cancelled", "Cancelled"],
];

const money = (value) => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(Number(value || 0));

const date = (value) => value ? new Date(value).toLocaleDateString("en-NG", {
  day: "2-digit", month: "short", year: "numeric",
}) : "—";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [summary, setSummary] = useState(null);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(null);
  const [notice, setNotice] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOwner, setIsOwner] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [dashboard, orderList, inbox] = await Promise.all([
        apiRequest("/api/orders/admin/dashboard/"),
        apiRequest("/api/orders/admin/orders/"),
        apiRequest("/api/orders/admin/messages/"),
      ]);
      setSummary(dashboard);
      setOrders(Array.isArray(orderList) ? orderList : []);
      setMessages(Array.isArray(inbox) ? inbox : []);
    } catch (err) {
      if (err.message?.toLowerCase().includes("authentication") || err.message?.toLowerCase().includes("credentials")) {
        router.replace("/staff/login?next=/admin");
        return;
      }
      setError(err.message || "Could not load admin data.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("iqma_user") || "{}");
      setIsOwner(Boolean(currentUser.is_superuser));
    } catch {}
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/staff/login?next=/admin");
      return;
    }
    load();
  }, [load, router]);

  async function updateStatus(order, nextStatus) {
    setUpdating(order.id);
    setNotice("");
    try {
      const updated = await apiRequest(`/api/orders/admin/orders/${order.id}/status/`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      setOrders((current) => current.map((item) => item.id === updated.id ? updated : item));
      setSummary((current) => current ? {
        ...current,
        recent_orders: current.recent_orders?.map((item) => item.id === updated.id ? updated : item),
      } : current);
      setNotice(`${updated.order_number} updated to ${nextStatus}.`);
      await load();
    } catch (err) {
      setError(err.message || "Could not update order status.");
    } finally {
      setUpdating(null);
    }
  }

  async function markRead(message) {
    try {
      const updated = await apiRequest(`/api/orders/admin/messages/${message.id}/read/`, {
        method: "PATCH",
        body: JSON.stringify({ is_read: !message.is_read }),
      });
      setMessages((current) => current.map((item) => item.id === updated.id ? { ...item, is_read: updated.is_read } : item));
    } catch (err) {
      setError(err.message || "Could not update message.");
    }
  }

  async function logout() {
    try { await apiRequest("/api/auth/logout/", { method: "POST" }); } catch {}
    localStorage.removeItem("iqma_token");
    localStorage.removeItem("iqma_user");
    window.dispatchEvent(new Event("iqma-auth-changed"));
    router.replace("/staff/login");
  }

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = filter === "all" || order.status === filter;
    const query = search.toLowerCase().trim();
    const matchesSearch = !query || [order.order_number, order.full_name, order.email, order.phone]
      .some((value) => String(value || "").toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  const stats = [
    { label: "All orders", value: summary?.total_orders ?? "—", icon: ShoppingBag, note: "All checkout orders" },
    { label: "Today", value: summary?.today_orders ?? "—", icon: Clock3, note: "Orders received today" },
    { label: "This week", value: summary?.week_orders ?? "—", icon: Truck, note: "Since Monday" },
    { label: "This month", value: summary?.month_orders ?? "—", icon: Package, note: "Calendar month to date" },
    { label: "Active orders", value: summary?.active_orders ?? "—", icon: ShoppingBag, note: "Excludes cancellations" },
    { label: "Cancelled", value: summary?.cancelled_orders ?? "—", icon: AlertCircle, note: "Kept in order history" },
    { label: "Delivered revenue", value: money(summary?.total_revenue), icon: Banknote, note: "Delivered orders only" },
  ];

  return (
    <main className="min-h-screen bg-[#f5f0ec] text-[#292522]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 flex-col bg-[#512b3a] px-5 py-7 text-white md:flex">
          <Link href="/" className="mb-10 flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#c5a46d] text-sm font-bold text-[#512b3a]">IQ</div>
            <div><p className="font-semibold tracking-wide">IQMA</p><p className="text-xs text-white/60">Fashion World</p></div>
          </Link>
          <p className="mb-3 px-3 text-[10px] uppercase tracking-[0.22em] text-white/45">Workspace</p>
          <a href="#overview" className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-3 text-sm"><LayoutDashboard size={17}/> Overview</a>
          <a href="#orders" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/10"><Package size={17}/> Orders</a>
          <Link href="/admin/products" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/10"><Package size={17}/> Products</Link>
          {isOwner && <Link href="/admin/staff" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/10"><Users size={17}/> Staff & Access</Link>}
          <a href="#messages" className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/10"><Mail size={17}/> Messages <span className="ml-auto rounded-full bg-[#c5a46d] px-2 py-0.5 text-xs text-[#512b3a]">{summary?.unread_messages ?? 0}</span></a>
          <div className="mt-auto border-t border-white/10 pt-5">
            <Link href="/" className="block rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/10">View storefront ↗</Link>
            <button onClick={logout} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/10"><LogOut size={17}/> Sign out</button>
          </div>
        </aside>

        <section className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#987080]">IQMA / Admin</p>
              <h1 className="mt-2 text-2xl font-semibold text-[#512b3a] sm:text-3xl">Good day, Admin</h1>
              <p className="mt-1 text-sm text-[#292522]/60">Manage orders and customer enquiries.</p>
            </div>
            <div className="flex items-center gap-2">
              {isOwner && <Link href="/admin/staff" className="flex items-center gap-2 rounded-xl border border-[#512b3a]/15 bg-white px-4 py-2.5 text-sm text-[#512b3a]"><Users size={16}/> Staff & Access</Link>}
              <button onClick={load} disabled={loading} className="flex items-center gap-2 rounded-xl border border-[#512b3a]/15 bg-white px-4 py-2.5 text-sm text-[#512b3a] disabled:opacity-60"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button>
              <button onClick={logout} className="flex items-center gap-2 rounded-xl bg-[#512b3a] px-4 py-2.5 text-sm text-white md:hidden"><LogOut size={16}/> Sign out</button>
            </div>
          </header>

          {error && <div role="alert" className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle size={18} className="mt-0.5 shrink-0"/><div><p className="font-semibold">Could not load admin workspace</p><p className="mt-1">{error}</p><p className="mt-2 text-xs">Make sure you signed in with an account that has Django staff/admin access.</p></div></div>}
          {notice && <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

          <div id="overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ label, value, icon: Icon, note }) => <article key={label} className="rounded-2xl border border-[#512b3a]/8 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><span className="text-sm text-[#292522]/60">{label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f5f0ec] text-[#987080]"><Icon size={17}/></span></div>
              <p className="mt-4 text-2xl font-semibold text-[#512b3a]">{loading ? "…" : value}</p>
              <p className="mt-1 text-xs text-[#292522]/50">{note}</p>
            </article>)}
          </div>

          <section id="orders" className="mt-8 overflow-hidden rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#512b3a]/8 p-5 sm:p-6">
              <div><h2 className="text-lg font-semibold text-[#512b3a]">Recent orders</h2><p className="mt-1 text-sm text-[#292522]/55">Update order progress as you fulfil each order.</p></div>
              <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                <div className="relative min-w-[180px] flex-1 sm:flex-none"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#987080]"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order or customer" className="w-full rounded-xl border border-[#512b3a]/15 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#987080]"/></div>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-[#512b3a]/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#987080]"><option value="all">All statuses</option>{STATUSES.map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#faf7f5] text-xs uppercase tracking-wider text-[#292522]/50"><tr><th className="px-5 py-3 font-medium">Order</th><th className="px-5 py-3 font-medium">Customer</th><th className="px-5 py-3 font-medium">Date</th><th className="px-5 py-3 font-medium">Total</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium">Update</th><th className="px-5 py-3 font-medium">Details</th></tr></thead>
                <tbody className="divide-y divide-[#512b3a]/6">
                  {filteredOrders.map((order) => <tr key={order.id} className="hover:bg-[#faf7f5]/70">
                    <td className="px-5 py-4"><p className="font-medium text-[#512b3a]">{order.order_number}</p><p className="mt-1 text-xs text-[#292522]/45">{order.items?.length || 0} item(s)</p></td>
                    <td className="px-5 py-4"><p className="font-medium">{order.full_name}</p><p className="mt-1 text-xs text-[#292522]/50">{order.email}</p></td>
                    <td className="px-5 py-4 text-[#292522]/60">{date(order.created_at)}</td>
                    <td className="px-5 py-4 font-medium">{money(order.total)}</td>
                    <td className="px-5 py-4"><span className="rounded-full bg-[#f5f0ec] px-3 py-1.5 text-xs capitalize text-[#512b3a]">{order.status}</span></td>
                    <td className="px-5 py-4"><select aria-label={`Update ${order.order_number} status`} disabled={updating === order.id} value={order.status} onChange={(e) => updateStatus(order, e.target.value)} className="rounded-lg border border-[#512b3a]/15 bg-white px-2.5 py-2 text-xs capitalize outline-none focus:border-[#987080] disabled:opacity-50">{STATUSES.map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></td><td className="px-5 py-4"><button onClick={() => setSelectedOrder(order)} className="rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] hover:bg-[#f5f0ec]">View</button></td>
                  </tr>)}
                  {!loading && filteredOrders.length === 0 && <tr><td colSpan="7" className="px-5 py-12 text-center text-sm text-[#292522]/50">No matching orders yet.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#512b3a]/8 px-5 py-3 text-xs text-[#292522]/50">Showing up to 250 orders from the database.</div>
          </section>

          <section id="messages" className="mt-8 rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#512b3a]/8 p-5 sm:p-6"><div><h2 className="text-lg font-semibold text-[#512b3a]">Customer messages</h2><p className="mt-1 text-sm text-[#292522]/55">Website enquiries saved in your database.</p></div><span className="rounded-full bg-[#f5f0ec] px-3 py-1.5 text-xs text-[#512b3a]">{messages.filter((item) => !item.is_read).length} unread</span></div>
            <div className="divide-y divide-[#512b3a]/8">
              {messages.map((message) => <article key={message.id} className={`p-5 sm:p-6 ${message.is_read ? "" : "bg-[#fcf9f7]"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-[#512b3a]">{message.subject}</h3>{!message.is_read && <span className="rounded-full bg-[#c5a46d]/25 px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#512b3a]">New</span>}</div><p className="mt-1 text-xs text-[#292522]/55">{message.full_name} · {message.email || message.phone || "No contact details"} · {date(message.created_at)}</p></div><button onClick={() => markRead(message)} className="flex items-center gap-2 rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] hover:bg-[#f5f0ec]">{message.is_read ? <Eye size={14}/> : <Check size={14}/>} {message.is_read ? "Mark unread" : "Mark read"}</button></div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#292522]/75">{message.message}</p>
              </article>)}
              {!loading && messages.length === 0 && <div className="p-10 text-center text-sm text-[#292522]/50">No customer messages yet.</div>}
            </div>
          </section>

          {selectedOrder && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24151c]/60 p-4" role="dialog" aria-modal="true" aria-label={`Order ${selectedOrder.order_number} details`}><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-7"><div className="flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.18em] text-[#987080]">Order details</p><h2 className="mt-2 text-xl font-semibold text-[#512b3a]">{selectedOrder.order_number}</h2></div><button onClick={() => setSelectedOrder(null)} className="rounded-lg border border-[#512b3a]/15 px-3 py-2 text-sm text-[#512b3a]">Close</button></div><div className="mt-6 grid gap-4 rounded-xl bg-[#faf7f5] p-4 sm:grid-cols-2"><div><p className="text-xs text-[#292522]/50">Customer</p><p className="mt-1 text-sm font-medium">{selectedOrder.full_name}</p><p className="mt-1 text-sm text-[#292522]/70">{selectedOrder.email}</p><p className="mt-1 text-sm text-[#292522]/70">{selectedOrder.phone}</p></div><div><p className="text-xs text-[#292522]/50">Delivery address</p><p className="mt-1 whitespace-pre-wrap text-sm">{selectedOrder.delivery_address}</p></div></div><h3 className="mt-6 font-semibold text-[#512b3a]">Items</h3><div className="mt-3 divide-y divide-[#512b3a]/8">{(selectedOrder.items || []).map((item) => <div key={item.id} className="flex justify-between gap-4 py-3 text-sm"><div><p className="font-medium">{item.product_name}</p><p className="mt-1 text-xs text-[#292522]/50">Qty {item.quantity} × {money(item.unit_price)}</p></div><p className="font-medium">{money(item.line_total)}</p></div>)}</div><div className="mt-4 space-y-2 border-t border-[#512b3a]/10 pt-4 text-sm"><div className="flex justify-between"><span className="text-[#292522]/60">Subtotal</span><span>{money(selectedOrder.subtotal)}</span></div><div className="flex justify-between"><span className="text-[#292522]/60">Delivery</span><span>{money(selectedOrder.delivery_fee)}</span></div><div className="flex justify-between text-base font-semibold text-[#512b3a]"><span>Total</span><span>{money(selectedOrder.total)}</span></div></div></div></div>}
          <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#292522]/45"><p>IQMA Fashion World · Staff workspace</p><Link href="/" className="flex items-center gap-1 hover:text-[#512b3a]">Open storefront <ArrowUpRight size={13}/></Link></footer>
        </section>
      </div>
    </main>
  );
}
