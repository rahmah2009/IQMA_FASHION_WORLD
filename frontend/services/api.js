const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  const token = typeof window !== "undefined" ? localStorage.getItem("iqma_token") : null;
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Token ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload?.detail || payload?.error || Object.values(payload || {}).flat().join(" ") || "Something went wrong. Please try again.";
    throw new Error(message);
  }
  return payload;
}

export function normaliseProduct(product) {
  return {
    ...product,
    category: typeof product.category === "string" ? product.category : product.category?.name || "",
    image: product.image || "/images/placeholder-product.webp",
    price: product.price === null || product.price === undefined ? null : Number(product.price),
  };
}
