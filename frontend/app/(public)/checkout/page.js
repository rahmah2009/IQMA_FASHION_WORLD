"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { apiRequest } from "@/services/api";

const initialForm = { full_name: "", email: "", phone: "", delivery_address: "", delivery_location: "ilorin" };

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);
  const [authState, setAuthState] = useState("checking");

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      setAuthState("signed-out");
      return;
    }
    apiRequest("/api/auth/me/")
      .then((profile) => {
        setForm((current) => ({
          ...current,
          full_name: [profile.user.first_name, profile.user.last_name].filter(Boolean).join(" ") || current.full_name,
          email: profile.user.email || current.email,
        }));
        setAuthState("signed-in");
      })
      .catch(() => {
        localStorage.removeItem("iqma_token");
        localStorage.removeItem("iqma_user");
        window.dispatchEvent(new Event("iqma-auth-changed"));
        setAuthState("signed-out");
      });
  }, []);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (!cartItems.length) {
      setError("Your cart is empty.");
      return;
    }
    if (authState !== "signed-in") {
      setError("Please sign in before placing your order.");
      return;
    }
    setSubmitting(true);
    try {
      const created = await apiRequest("/api/orders/create/", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          items: cartItems.map((item) => ({ product_id: item.id, quantity: item.quantity })),
        }),
      });
      setOrder(created);
      clearCart();
    } catch (err) {
      setError(err.message || "We could not place your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (order) {
    return (
      <section className="min-h-[70vh] bg-background px-6 py-24">
        <div className="mx-auto max-w-2xl bg-cream p-8 text-center sm:p-12">
          <p className="text-sm uppercase tracking-[0.25em] text-mauve">Order received</p>
          <h1 className="mt-4 text-3xl font-semibold text-plum">Thank you for shopping with IQMA.</h1>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">Your order has been saved to your customer account. Our team will contact you to confirm delivery and payment arrangements.</p>
          <p className="mt-6 text-lg font-semibold text-plum">Order reference: {order.order_number}</p>
          <p className="mt-2 text-sm text-charcoal/70">Order total: ₦{Number(order.total).toLocaleString("en-NG")}</p>
          <Link href="/account" className="mt-8 inline-block bg-plum px-7 py-3 text-sm font-medium text-white">View my orders</Link>
        </div>
      </section>
    );
  }

  if (authState === "checking") {
    return <section className="px-6 py-28 text-center text-sm text-charcoal/60">Checking your sign-in...</section>;
  }

  if (authState === "signed-out") {
    return (
      <section className="min-h-[65vh] bg-background px-6 py-24">
        <div className="mx-auto max-w-xl bg-cream p-8 text-center sm:p-12">
          <p className="text-xs uppercase tracking-[0.25em] text-mauve">Customer account</p>
          <h1 className="mt-4 text-3xl font-semibold text-plum">Sign in to continue</h1>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">Please sign in or create an account before checkout. This lets IQMA attach your order to your account so you can track it later. Your cart will remain saved while you sign in.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/login?next=/checkout" className="bg-plum px-7 py-3 text-sm font-medium text-white">Sign in</Link>
            <Link href="/register?next=/checkout" className="border border-plum px-7 py-3 text-sm font-medium text-plum">Create account</Link>
          </div>
        </div>
      </section>
    );
  }

  if (!cartItems.length) {
    return (
      <section className="px-6 py-28 text-center">
        <h1 className="text-3xl font-semibold text-plum">Your cart is empty</h1>
        <Link href="/collections" className="mt-6 inline-block text-sm text-mauve underline">Explore collections</Link>
      </section>
    );
  }

  return (
    <section className="bg-background px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-mauve">Almost yours</p>
          <h1 className="mt-3 text-4xl font-semibold text-plum">Checkout</h1>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">Enter your delivery details. IQMA will contact you to confirm payment and delivery arrangements.</p>
          <form onSubmit={submit} className="mt-8 space-y-5 bg-cream p-6 sm:p-8">
            {[
              ["full_name", "Full name", "text"],
              ["email", "Email address", "email"],
              ["phone", "Phone number", "tel"],
            ].map(([name, label, type]) => (
              <div key={name}>
                <label htmlFor={name} className="mb-2 block text-sm font-medium text-plum">{label}</label>
                <input id={name} name={name} type={type} required value={form[name]} onChange={update}
                  className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum" />
              </div>
            ))}
            <div>
              <label htmlFor="delivery_address" className="mb-2 block text-sm font-medium text-plum">Full delivery address</label>
              <textarea id="delivery_address" name="delivery_address" required rows={4} value={form.delivery_address} onChange={update}
                placeholder="House number, street, area, city and state"
                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum" />
            </div>
            <div>
              <label htmlFor="delivery_location" className="mb-2 block text-sm font-medium text-plum">Delivery zone</label>
              <select id="delivery_location" name="delivery_location" value={form.delivery_location} onChange={update}
                className="w-full border border-plum/20 bg-background px-4 py-3 text-sm outline-none focus:border-plum">
                <option value="ilorin">Within Ilorin — ₦2,000</option>
                <option value="nigeria">Outside Ilorin, within Nigeria — ₦5,000</option>
              </select>
            </div>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button disabled={submitting} type="submit" className="w-full bg-plum px-6 py-4 text-sm font-medium text-white transition hover:bg-mauve disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Placing order..." : "Place order"}
            </button>
            <p className="text-xs leading-6 text-charcoal/60">No payment is collected on this page. Payment instructions will be confirmed directly by IQMA after the order is received.</p>
          </form>
        </div>
        <aside className="h-fit bg-cream p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-plum">Your order</h2>
          <div className="mt-6 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between gap-4 text-sm">
                <span className="text-charcoal/75">{item.name} × {item.quantity}</span>
                <span className="shrink-0 font-medium text-plum">{typeof item.price === "number" ? `₦${(item.price * item.quantity).toLocaleString("en-NG")}` : "Price on enquiry"}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-plum/15 pt-5 text-xs leading-6 text-charcoal/60">Delivery is charged separately according to your selected zone. The final total is calculated securely by the store.</div>
          <Link href="/cart" className="mt-6 inline-block text-sm text-mauve underline">Return to cart</Link>
        </aside>
      </div>
    </section>
  );
}
