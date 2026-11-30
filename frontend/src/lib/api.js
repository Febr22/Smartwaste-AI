const BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function getHealth() {
  const r = await fetch(`${BASE}/health`);
  if (!r.ok) throw new Error("API tidak sehat");
  return r.json();
}

export async function getModels() {
  const r = await fetch(`${BASE}/models`);
  if (!r.ok) throw new Error("Gagal memuat daftar model");
  const d = await r.json();
  const list = Array.isArray(d) ? d : d.models ?? [];
  const models = list.map((m) =>
    typeof m === "string"
      ? { id: m, name: m }
      : { id: m.id ?? m.key ?? m.name, name: m.name ?? m.id ?? m.key }
  );
  return { models, default: d.default ?? d.default_model ?? models[0]?.id };
}

export async function predict(file, model) {
  const fd = new FormData();
  fd.append("file", file);
  const r = await fetch(`${BASE}/predict?model=${encodeURIComponent(model)}`, {
    method: "POST",
    body: fd,
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.detail ?? `Permintaan gagal (${r.status})`);
  }
  return r.json();
}