"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, ShoppingBag, ArrowRight, Eye, XCircle } from "lucide-react";
import { apiRequest } from "@/services/api";

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/login");
      return;
    }

    let active = true;
    apiRequest("/api/orders/my-orders/")
      .then((history) => {
        if (active) setOrders(Array.isArray(history) ? history : []);
      })
      .catch((err) => {
        if (active) setError(err.message || "We couldn't load your orders. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function cancelOrder(order) {
    if (!window.confirm(`Cancel order ${order.order_number}? This cannot be undone.`)) return;
    setCancelling(order.id);
    setError("");
    setNotice("");
    try {
      const updated = await apiRequest(`/api/orders/my-orders/${order.id}/cancel/`, { method: "POST" });
      setOrders((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice(`${updated.order_number} has been cancelled.`);
    } catch (err) {
      setError(err.message || "We could not cancel this order.");
    } finally {
      setCancelling(null);
    }
  }

  function getStatusStyle(status) {
    const styles = {
      received: "bg-blue-100 text-blue-700",
      processing: "bg-yellow-100 text-yellow-700",
      shipped: "bg-purple-100 text-purple-700",
      delivered: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    return styles[status] || "bg-cream text-charcoal";
  }

  if (loading) {
    return <div className="py-16 text-center text-sm text-charcoal/60">Loading your orders...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
          <Package size={23} />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-plum">My Orders</h2>
          <p className="mt-1 text-sm text-charcoal/60">View and track your purchases.</p>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {notice && <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">{notice}</p>}

      <section className="space-y-4">
        {orders.length === 0 ? (
          <div className="rounded-2xl border border-cream bg-white px-5 py-12 text-center">
            <ShoppingBag size={36} className="mx-auto text-mauve" />
            <h3 className="mt-4 font-semibold text-plum">No orders yet</h3>
            <p className="mt-2 text-sm text-charcoal/60">
              {error ? "Your order history couldn't be loaded." : "Your purchases will appear here after checkout."}
            </p>
            <Link
              href="/collections"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve"
            >
              Start Shopping <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <article key={order.id} className="rounded-2xl border border-cream bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-charcoal/50">Order Number</p>
                  <h3 className="mt-1 font-semibold text-plum">{order.order_number}</h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-cream pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-charcoal/50">Order Date</p>
                  <p className="mt-1 text-sm font-medium text-charcoal">
                    {order.created_at ? new Date(order.created_at).toLocaleDateString("en-NG") : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-charcoal/50">Items</p>
                  <p className="mt-1 text-sm font-medium text-charcoal">{order.items?.length || 0}</p>
                </div>
                <div>
                  <p className="text-xs text-charcoal/50">Total Amount</p>
                  <p className="mt-1 text-sm font-semibold text-plum">
                    ₦{Number(order.total || 0).toLocaleString("en-NG")}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-end gap-4 border-t border-cream pt-4">
                {["received", "processing"].includes(order.status) && (
                  <button type="button" onClick={() => cancelOrder(order)} disabled={cancelling === order.id} className="inline-flex items-center gap-2 text-sm font-medium text-red-600 transition hover:text-red-800 disabled:opacity-50">
                    <XCircle size={17} /> {cancelling === order.id ? "Cancelling..." : "Cancel order"}
                  </button>
                )}
                <Link
                  href={`/account/orders/${order.order_number}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-mauve transition hover:text-plum"
                >
                  <Eye size={17} /> View Details
                </Link>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
