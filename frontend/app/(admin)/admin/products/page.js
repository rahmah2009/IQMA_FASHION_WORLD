"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Search, RefreshCw, Save, Eye, EyeOff, X, AlertCircle } from "lucide-react";
import { apiRequest } from "@/services/api";

const money = (value) => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(Number(value || 0));

const emptyForm = { name: "", slug: "", category_id: "", price: "", image: "", description: "" };

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingPrice, setEditingPrice] = useState(null);
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [list, categoryList] = await Promise.all([
        apiRequest("/api/products/admin/"),
        apiRequest("/api/products/admin/categories/"),
      ]);
      setProducts(Array.isArray(list) ? list : []);
      setCategories(Array.isArray(categoryList) ? categoryList : []);
    } catch (err) {
      setError(err.message || "Could not load products. Staff access is required.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("iqma_token")) {
      router.replace("/staff/login?next=/admin/products");
      return;
    }
    load();
  }, [load, router]);

  function updateForm(key, value) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "name" && !current.slug) {
        next.slug = value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      }
      return next;
    });
  }

  async function createProduct(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const created = await apiRequest("/api/products/admin/", {
        method: "POST",
        body: JSON.stringify({ ...form, category_id: Number(form.category_id), price: Number(form.price) }),
      });
      setProducts((current) => [created, ...current]);
      setForm(emptyForm);
      setShowForm(false);
      setNotice(`${created.name} added to the catalogue.`);
    } catch (err) {
      setError(err.message || "Could not create product.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(product) {
    setError("");
    setNotice("");
    try {
      const updated = await apiRequest(`/api/products/admin/${product.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ is_active: !product.is_active }),
      });
      setProducts((current) => current.map((item) => item.id === updated.id ? updated : item));
      setNotice(`${updated.name} is now ${updated.is_active ? "visible in" : "hidden from"} the storefront.`);
    } catch (err) {
      setError(err.message || "Could not update product.");
    }
  }

  async function savePrice(product) {
    setSaving(true);
    setError("");
    try {
      const updated = await apiRequest(`/api/products/admin/${product.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ price: Number(price) }),
      });
      setProducts((current) => current.map((item) => item.id === updated.id ? updated : item));
      setEditingPrice(null);
      setNotice(`${updated.name} price updated.`);
    } catch (err) {
      setError(err.message || "Could not update price.");
    } finally {
      setSaving(false);
    }
  }

  const filtered = products.filter((item) =>
    [item.name, item.slug, item.category].some((value) => String(value || "").toLowerCase().includes(search.toLowerCase().trim()))
  );

  return (
    <main className="min-h-screen bg-[#f5f0ec] px-4 py-6 text-[#292522] sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/admin" className="mb-3 inline-flex items-center gap-2 text-sm text-[#987080] hover:text-[#512b3a]"><ArrowLeft size={16}/> Admin overview</Link>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#987080]">IQMA / Catalogue</p>
            <h1 className="mt-2 text-2xl font-semibold text-[#512b3a] sm:text-3xl">Products & catalogue</h1>
            <p className="mt-1 text-sm text-[#292522]/60">Manage catalogue details and storefront visibility.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={load} disabled={loading} className="flex items-center gap-2 rounded-xl border border-[#512b3a]/15 bg-white px-4 py-2.5 text-sm text-[#512b3a] disabled:opacity-60"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button>
            <button onClick={() => setShowForm((value) => !value)} className="flex items-center gap-2 rounded-xl bg-[#512b3a] px-4 py-2.5 text-sm text-white"><Plus size={16}/> Add product</button>
          </div>
        </header>

        {error && <div role="alert" className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle size={18} className="shrink-0"/><div>{error}<p className="mt-1 text-xs">Sign in with a Django staff/admin account to manage the catalogue.</p></div></div>}
        {notice && <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

        {showForm && <section className="mb-7 rounded-2xl border border-[#512b3a]/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-semibold text-[#512b3a]">Add a catalogue product</h2><button onClick={() => setShowForm(false)} aria-label="Close form" className="rounded-lg p-2 hover:bg-[#f5f0ec]"><X size={18}/></button></div>
          <form onSubmit={createProduct} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-[#512b3a]">Product name<input required value={form.name} onChange={(e) => updateForm("name", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a]">Slug<input required value={form.slug} onChange={(e) => updateForm("slug", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a]">Category<select required value={form.category_id} onChange={(e) => updateForm("category_id", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 bg-white px-3 py-3 text-sm outline-none focus:border-[#987080]"><option value="">Choose category</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="text-sm text-[#512b3a]">Price (₦)<input required type="number" min="0" step="1" value={form.price} onChange={(e) => updateForm("price", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a] sm:col-span-2">Image path or URL<input value={form.image} onChange={(e) => updateForm("image", e.target.value)} placeholder="/images/product.jpg" className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a] sm:col-span-2">Description<textarea rows="3" value={form.description} onChange={(e) => updateForm("description", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <div className="sm:col-span-2"><button disabled={saving} className="rounded-xl bg-[#512b3a] px-5 py-3 text-sm font-medium text-white disabled:opacity-60">{saving ? "Saving…" : "Save product"}</button></div>
          </form>
        </section>}

        <section className="overflow-hidden rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#512b3a]/8 p-5 sm:p-6"><div><h2 className="text-lg font-semibold text-[#512b3a]">Catalogue</h2><p className="mt-1 text-sm text-[#292522]/55">{products.length} products loaded from the database</p></div><div className="relative w-full sm:max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#987080]"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" className="w-full rounded-xl border border-[#512b3a]/15 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#987080]"/></div></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-[#faf7f5] text-xs uppercase tracking-wider text-[#292522]/50"><tr><th className="px-5 py-3 font-medium">Product</th><th className="px-5 py-3 font-medium">Category</th><th className="px-5 py-3 font-medium">Price</th><th className="px-5 py-3 font-medium">Visibility</th><th className="px-5 py-3 font-medium">Action</th></tr></thead><tbody className="divide-y divide-[#512b3a]/6">
            {filtered.map((product) => <tr key={product.id} className="hover:bg-[#faf7f5]/70"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="h-12 w-12 overflow-hidden rounded-lg bg-[#f5f0ec]">{product.image && <img src={product.image} alt="" className="h-full w-full object-cover"/>}</div><div><p className="font-medium text-[#512b3a]">{product.name}</p><p className="mt-1 text-xs text-[#292522]/45">{product.slug}</p></div></div></td><td className="px-5 py-4 text-[#292522]/65">{product.category}</td><td className="px-5 py-4">{editingPrice === product.id ? <div className="flex items-center gap-2"><input aria-label="New price" type="number" min="0" step="1" value={price} onChange={(e) => setPrice(e.target.value)} className="w-24 rounded-lg border border-[#512b3a]/15 px-2 py-2 text-xs"/><button onClick={() => savePrice(product)} disabled={saving || price === ""} className="rounded-lg bg-[#512b3a] p-2 text-white disabled:opacity-50" aria-label="Save price"><Save size={14}/></button></div> : <button onClick={() => { setEditingPrice(product.id); setPrice(String(product.price)); }} className="font-medium text-[#512b3a] underline decoration-[#987080]/50 underline-offset-4">{money(product.price)}</button>}</td><td className="px-5 py-4"><span className={`rounded-full px-3 py-1.5 text-xs ${product.is_active ? "bg-emerald-50 text-emerald-700" : "bg-[#f5f0ec] text-[#292522]/55"}`}>{product.is_active ? "Visible" : "Hidden"}</span></td><td className="px-5 py-4"><button onClick={() => toggleActive(product)} className="flex items-center gap-2 rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] hover:bg-[#f5f0ec]">{product.is_active ? <EyeOff size={14}/> : <Eye size={14}/>} {product.is_active ? "Hide" : "Publish"}</button></td></tr>)}
            {!loading && filtered.length === 0 && <tr><td colSpan="5" className="px-5 py-12 text-center text-sm text-[#292522]/50">No matching products.</td></tr>}
          </tbody></table></div>
        </section>
        <p className="mt-6 text-xs text-[#292522]/45">Product updates are saved directly to the catalogue database.</p>
      </div>
    </main>
  );
}
