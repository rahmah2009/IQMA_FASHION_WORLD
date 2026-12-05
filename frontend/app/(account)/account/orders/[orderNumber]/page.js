"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { apiRequest } from "@/services/api";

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

function OrderDetailsContent() {
  const { orderNumber } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/login");
      return;
    }

    let active = true;
    apiRequest("/api/orders/my-orders/")
      .then((history) => {
        const found = Array.isArray(history)
          ? history.find((item) => item.order_number === orderNumber)
          : null;
        if (active) setOrder(found || null);
      })
      .catch((err) => {
        if (active) setError(err.message || "We couldn't load this order.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [orderNumber, router]);

  if (loading) {
    return <div className="py-12 text-center text-sm text-charcoal/60">Loading order details...</div>;
  }

  if (error || !order) {
    return (
      <div className="rounded-2xl border border-cream bg-white px-5 py-12 text-center">
        <Package size={36} className="mx-auto text-mauve" />
        <h2 className="mt-4 text-xl font-semibold text-plum">{error ? "Unable to Load Order" : "Order Not Found"}</h2>
        <p className="mt-2 text-sm text-charcoal/60">
          {error || "We couldn't find an order with that number in your account."}
        </p>
        <Link href="/account/orders" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-plum px-5 py-3 text-sm font-medium text-white hover:bg-mauve">
          <ArrowLeft size={17} /> Back to Orders
        </Link>
      </div>
    );
  }

  const items = order.items || [];

  return (
    <div className="space-y-6">
      <Link href="/account/orders" className="inline-flex items-center gap-2 text-sm text-mauve hover:text-plum">
        <ArrowLeft size={17} /> Back to Orders
      </Link>

      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-plum">
          <Package size={23} />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-plum">Order Details</h2>
          <p className="mt-1 text-sm text-charcoal/60">{order.order_number}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-cream bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-charcoal/50">Order Number</p>
            <h3 className="mt-1 font-semibold text-plum">{order.order_number}</h3>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(order.status)}`}>
            {order.status}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-5 border-t border-cream pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-charcoal/50">Order Date</p>
            <p className="mt-1 text-sm font-medium text-charcoal">
              {order.created_at ? new Date(order.created_at).toLocaleDateString("en-NG") : "—"}
            </p>
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Items</p>
            <p className="mt-1 text-sm font-medium text-charcoal">{items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}</p>
          </div>
          <div>
            <p className="text-xs text-charcoal/50">Total Amount</p>
            <p className="mt-1 text-sm font-semibold text-plum">₦{Number(order.total || 0).toLocaleString("en-NG")}</p>
          </div>
        </div>
      </div>

      <section className="rounded-2xl border border-cream bg-white p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-plum">Ordered Items</h3>
        <div className="mt-5 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-cream pb-4 last:border-b-0 last:pb-0">
              <div>
                <h4 className="font-medium text-charcoal">{item.product_name}</h4>
                <p className="mt-1 text-sm text-charcoal/60">Quantity: {item.quantity}</p>
              </div>
              <p className="font-semibold text-plum">₦{Number(item.line_total || 0).toLocaleString("en-NG")}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-2 border-t border-cream pt-4 text-sm">
          <div className="flex justify-between"><span className="text-charcoal/60">Subtotal</span><span>₦{Number(order.subtotal || 0).toLocaleString("en-NG")}</span></div>
          <div className="flex justify-between"><span className="text-charcoal/60">Delivery fee</span><span>₦{Number(order.delivery_fee || 0).toLocaleString("en-NG")}</span></div>
          <div className="flex justify-between font-semibold text-plum"><span>Total</span><span>₦{Number(order.total || 0).toLocaleString("en-NG")}</span></div>
        </div>
      </section>
    </div>
  );
}

export default function OrderDetailsPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-sm text-charcoal/60">Loading order details...</div>}>
      <OrderDetailsContent />
    </Suspense>
  );
}
