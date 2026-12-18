const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "تعذر إتمام الطلب");
  return data;
}

export const fetchPharmacies = () => request("/pharmacies");
export const createPharmacy = (payload) =>
  request("/pharmacies", { method: "POST", body: JSON.stringify(payload) });
export const searchMedicines = (query) =>
  request(`/medicines/search?q=${encodeURIComponent(query)}`);
export const updateInventoryStatus = (payload) =>
  request("/inventory", { method: "PATCH", body: JSON.stringify(payload) });


