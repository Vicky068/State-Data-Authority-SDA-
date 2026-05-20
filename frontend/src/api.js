const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      data.detail ||
      (Array.isArray(data.errors) ? data.errors.join(" ") : null) ||
      `Request failed (${res.status})`;
    throw new Error(typeof message === "string" ? message : JSON.stringify(message));
  }
  return data;
}

export function fetchDatasets(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });
  const qs = query.toString();
  return request(`/api/datasets${qs ? `?${qs}` : ""}`);
}

export function fetchDataset(id) {
  return request(`/api/datasets/${id}`);
}

export function createDataset(payload) {
  return request("/api/datasets", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchSectors() {
  return request("/api/sectors");
}

export function fetchDepartments() {
  return request("/api/departments");
}
