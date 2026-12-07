"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Plus, Search, RefreshCw, Save, Eye, EyeOff, X,
  AlertCircle, Pencil, ImagePlus, Trash2, Upload,
} from "lucide-react";
import { apiRequest } from "@/services/api";

const money = (value) => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(Number(value || 0));

const emptyForm = {
  name: "", slug: "", category_id: "", price: "", image: "", description: "",
};
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
    setImagePreview("");
    setError("");
    setShowForm(true);
  }

  function openEditForm(product) {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      slug: product.slug || "",
      category_id: String(product.category_id || ""),
      price: String(product.price ?? ""),
      image: product.image || "",
      description: product.description || "",
    });
    setSelectedImage(null);
    setImagePreview(product.image || "");
    setError("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setSelectedImage(null);
    setImagePreview("");
  }

  function chooseImage(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError("Choose an image smaller than 8 MB.");
      return;
    }
    setError("");
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function uploadImage(file) {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !uploadPreset) {
      throw new Error("Image uploads are not configured yet. Add the Cloudinary cloud name and unsigned upload preset to the frontend environment.");
    }
    const body = new FormData();
    body.append("file", file);
    body.append("upload_preset", uploadPreset);
    body.append("folder", "iqma-fashion-world/products");
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.secure_url) {
      throw new Error(result.error?.message || "Image upload failed. Please try again.");
    }
    return result.secure_url;
  }

  async function saveProduct(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    let imageUrl = form.image;
    try {
      if (selectedImage) {
        setUploadingImage(true);
        imageUrl = await uploadImage(selectedImage);
      }
      const payload = {
        ...form,
        image: imageUrl,
        category_id: Number(form.category_id),
        price: Number(form.price),
      };
      const saved = editingId
        ? await apiRequest(`/api/products/admin/${editingId}/`, {
            method: "PATCH",
            body: JSON.stringify(payload),
          })
        : await apiRequest("/api/products/admin/", {
            method: "POST",
            body: JSON.stringify(payload),
          });
      setProducts((current) => editingId
        ? current.map((item) => item.id === saved.id ? saved : item)
        : [saved, ...current]);
      setNotice(editingId ? `${saved.name} updated successfully.` : `${saved.name} added to the catalogue.`);
      closeForm();
    } catch (err) {
      setError(err.message || "Could not save product.");
    } finally {
      setSaving(false);
      setUploadingImage(false);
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
      setNotice(`${updated.name} is now ${updated.is_active ? "available on" : "hidden from"} the storefront.`);
    } catch (err) {
      setError(err.message || "Could not update product availability.");
    }
  }

  const filtered = products.filter((item) =>
    [item.name, item.slug, item.category].some((value) =>
      String(value || "").toLowerCase().includes(search.toLowerCase().trim())
    )
  );

  return (
    <main className="min-h-screen bg-[#f5f0ec] px-4 py-6 text-[#292522] sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/admin" className="mb-3 inline-flex items-center gap-2 text-sm text-[#987080] hover:text-[#512b3a]"><ArrowLeft size={16}/> Admin overview</Link>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#987080]">IQMA / Catalogue</p>
            <h1 className="mt-2 text-2xl font-semibold text-[#512b3a] sm:text-3xl">Products & catalogue</h1>
            <p className="mt-1 text-sm text-[#292522]/60">Add products, update details and manage product photos.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={load} disabled={loading} className="flex items-center gap-2 rounded-xl border border-[#512b3a]/15 bg-white px-4 py-2.5 text-sm text-[#512b3a] disabled:opacity-60"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh</button>
            <button onClick={openCreateForm} className="flex items-center gap-2 rounded-xl bg-[#512b3a] px-4 py-2.5 text-sm text-white"><Plus size={16}/> Add product</button>
          </div>
        </header>

        {error && <div role="alert" className="mb-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle size={18} className="shrink-0"/><div>{error}</div></div>}
        {notice && <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p>}

        {showForm && <section className="mb-7 rounded-2xl border border-[#512b3a]/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div><h2 className="text-lg font-semibold text-[#512b3a]">{editingId ? "Edit product" : "Add a catalogue product"}</h2><p className="mt-1 text-xs text-[#292522]/55">Changes are saved to the product database.</p></div>
            <button onClick={closeForm} aria-label="Close form" className="rounded-lg p-2 hover:bg-[#f5f0ec]"><X size={18}/></button>
          </div>
          <form onSubmit={saveProduct} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-[#512b3a]">Product name<input required value={form.name} onChange={(e) => updateForm("name", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a]">Product URL name<input required value={form.slug} onChange={(e) => updateForm("slug", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a]">Category<select required value={form.category_id} onChange={(e) => updateForm("category_id", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 bg-white px-3 py-3 text-sm outline-none focus:border-[#987080]"><option value="">Choose category</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="text-sm text-[#512b3a]">Price (₦)<input required type="number" min="0" step="1" value={form.price} onChange={(e) => updateForm("price", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>
            <label className="text-sm text-[#512b3a] sm:col-span-2">Description<textarea rows="4" value={form.description} onChange={(e) => updateForm("description", e.target.value)} className="mt-2 w-full rounded-xl border border-[#512b3a]/15 px-3 py-3 text-sm outline-none focus:border-[#987080]"/></label>

            <div className="sm:col-span-2">
              <span className="block text-sm text-[#512b3a]">Product photo</span>
              <div className="mt-2 flex flex-wrap items-start gap-4 rounded-xl border border-dashed border-[#987080]/40 bg-[#faf7f5] p-4">
                <div className="grid h-32 w-28 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#eee5e8]">
                  {imagePreview ? <img src={imagePreview} alt="Product preview" className="h-full w-full object-cover"/> : <ImagePlus className="text-[#987080]" size={28}/>}
                </div>
                <div className="min-w-0 flex-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#512b3a] px-4 py-2.5 text-sm text-white">
                    <Upload size={16}/> {selectedImage ? "Choose another photo" : "Upload photo"}
                    <input type="file" accept="image/*" className="sr-only" onChange={(e) => chooseImage(e.target.files?.[0])}/>
                  </label>
                  <p className="mt-2 text-xs text-[#292522]/55">Choose a photo from your phone or computer. JPG, PNG or WebP; maximum 8 MB.</p>
                  {imagePreview && <button type="button" onClick={() => { setSelectedImage(null); setImagePreview(""); updateForm("image", ""); }} className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-red-700"><Trash2 size={14}/> Remove product photo</button>}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              <button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-[#512b3a] px-5 py-3 text-sm font-medium text-white disabled:opacity-60"><Save size={16}/>{uploadingImage ? "Uploading photo…" : saving ? "Saving…" : editingId ? "Save changes" : "Add product"}</button>
              <button type="button" onClick={closeForm} className="rounded-xl border border-[#512b3a]/15 px-5 py-3 text-sm text-[#512b3a]">Cancel</button>
            </div>
          </form>
        </section>}

        <section className="overflow-hidden rounded-2xl border border-[#512b3a]/8 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#512b3a]/8 p-5 sm:p-6">
            <div><h2 className="text-lg font-semibold text-[#512b3a]">Catalogue</h2><p className="mt-1 text-sm text-[#292522]/55">{products.length} products loaded from the database</p></div>
            <div className="relative w-full sm:max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#987080]"/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products" className="w-full rounded-xl border border-[#512b3a]/15 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#987080]"/></div>
          </div>
          <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#faf7f5] text-xs uppercase tracking-wider text-[#292522]/50"><tr><th className="px-5 py-3 font-medium">Product</th><th className="px-5 py-3 font-medium">Category</th><th className="px-5 py-3 font-medium">Price</th><th className="px-5 py-3 font-medium">Store status</th><th className="px-5 py-3 font-medium">Manage</th></tr></thead>
            <tbody className="divide-y divide-[#512b3a]/6">
              {filtered.map((product) => <tr key={product.id} className="hover:bg-[#faf7f5]/70">
                <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="h-14 w-12 overflow-hidden rounded-lg bg-[#f5f0ec]">{product.image && <img src={product.image} alt={product.name} className="h-full w-full object-cover"/>}</div><div><p className="font-medium text-[#512b3a]">{product.name}</p><p className="mt-1 text-xs text-[#292522]/45">{product.slug}</p></div></div></td>
                <td className="px-5 py-4 text-[#292522]/65">{product.category}</td>
                <td className="px-5 py-4 font-medium">{money(product.price)}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-3 py-1.5 text-xs ${product.is_active ? "bg-emerald-50 text-emerald-700" : "bg-[#f5f0ec] text-[#292522]/55"}`}>{product.is_active ? "Available" : "Unavailable"}</span></td>
                <td className="px-5 py-4"><div className="flex items-center gap-2">
                  <button onClick={() => openEditForm(product)} className="inline-flex items-center gap-2 rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] hover:bg-[#f5f0ec]"><Pencil size={14}/> Edit</button>
                  <button onClick={() => toggleActive(product)} className="inline-flex items-center gap-2 rounded-lg border border-[#512b3a]/15 px-3 py-2 text-xs text-[#512b3a] hover:bg-[#f5f0ec]">{product.is_active ? <EyeOff size={14}/> : <Eye size={14}/>} {product.is_active ? "Mark unavailable" : "Make available"}</button>
                </div></td>
              </tr>)}
              {!loading && filtered.length === 0 && <tr><td colSpan="5" className="px-5 py-12 text-center text-sm text-[#292522]/50">No matching products.</td></tr>}
            </tbody>
          </table></div>
        </section>
        <p className="mt-6 text-xs text-[#292522]/45">Product details and photo URLs are saved with each catalogue record. Uploaded photos are stored in IQMA's Cloudinary media folder.</p>
      </div>
    </main>
  );
}
