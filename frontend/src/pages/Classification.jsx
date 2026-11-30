import { useEffect, useMemo, useRef, useState } from "react";
import { Card, PageTitle, Button } from "../components/ui";
import { getModels, predict } from "../lib/api";

const MAX_MB = 8;
const TYPES = ["image/jpeg", "image/png", "image/webp"];
const LABELS = { efficientnetb0: "EfficientNetB0 (usulan)", baseline_cnn: "Baseline CNN" };

function Gauge({ value }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const [v, setV] = useState(0);
  useEffect(() => {
    setV(0);
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setV(value)));
    return () => cancelAnimationFrame(t);
  }, [value]);
  return (
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-lime-soft)" strokeWidth="12" />
        <circle
          cx="60" cy="60" r={r} fill="none" stroke="var(--color-ink)" strokeWidth="12"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(.2,.7,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-xl font-extrabold">
        {(value * 100).toFixed(1)}%
      </div>
    </div>
  );
}

function Bars({ probabilities }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(false);
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
    return () => cancelAnimationFrame(t);
  }, [probabilities]);

  const rows = Object.entries(probabilities)
    .map(([name, p]) => ({ name, p: p * 100 }))
    .sort((a, b) => b.p - a.p);

  return (
    <ul className="space-y-2">
      {rows.map((r, i) => (
        <li key={r.name} className="grid grid-cols-[84px_1fr_48px] items-center gap-2 text-sm">
          <span className="font-semibold capitalize">{r.name}</span>
          <span className="h-4 overflow-hidden rounded-full border-2 border-ink bg-white">
            <span
              className={`block h-full rounded-full transition-[width] duration-700 ease-out ${
                i === 0 ? "bg-lime" : "bg-ink/25"
              }`}
              style={{ width: on ? `${r.p}%` : "0%", transitionDelay: `${i * 70}ms` }}
            />
          </span>
          <span className="text-right tabular-nums text-ink-soft">{r.p.toFixed(1)}%</span>
        </li>
      ))}
    </ul>
  );
}

export default function Classification() {
  const [models, setModels] = useState([]);
  const [model, setModel] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const input = useRef(null);

  useEffect(() => {
    getModels()
      .then((d) => {
        setModels(d.models);
        setModel(d.default);
      })
      .catch((e) => setError(e.message));
  }, []);

  const preview = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  function pick(f) {
    setResult(null);
    setError("");
    if (!f) return;
    if (!TYPES.includes(f.type)) return setError("Format harus JPG, PNG, atau WEBP.");
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Ukuran maksimal ${MAX_MB} MB.`);
    setFile(f);
  }

  async function run() {
    setLoading(true);
    setError("");
    try {
      setResult(await predict(file, model));
    } catch (e) {
      setError(
        e.message === "Failed to fetch"
          ? "Tidak dapat terhubung ke API. Pastikan backend berjalan."
          : e.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageTitle title="Klasifikasi Gambar" sub="Unggah foto sampah, pilih model, lalu jalankan prediksi." />
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Input">
          <div
            role="button"
            tabIndex={0}
            onClick={() => input.current.click()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              pick(e.dataTransfer.files[0]);
            }}
            className={`relative flex h-72 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-ink p-2 text-center text-sm transition ${
              drag ? "scale-[1.02] bg-lime" : "bg-lime-soft hover:bg-lime/40"
            }`}
          >
            {preview ? (
              <img src={preview} alt="Pratinjau" className="h-full w-full rounded-xl object-contain" />
            ) : (
              <div>
                <p className="font-bold">Seret foto ke sini atau klik untuk memilih</p>
                <p className="mt-1 text-xs text-ink-soft">JPG, PNG, atau WEBP, maksimal 8 MB</p>
              </div>
            )}
            {loading && (
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 animate-scan bg-ink shadow-[0_0_18px_6px_var(--color-lime)]"
              />
            )}
          </div>
          <input
            ref={input}
            type="file"
            accept={TYPES.join(",")}
            className="hidden"
            onChange={(e) => pick(e.target.files[0])}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label htmlFor="model" className="text-sm font-semibold">Model</label>
            <select
              id="model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm font-semibold"
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>{LABELS[m.id] ?? m.name}</option>
              ))}
            </select>
            <Button onClick={run} disabled={!file || !model || loading} className="ml-auto">
              {loading ? "Memproses..." : "Jalankan prediksi"}
            </Button>
          </div>
          {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
        </Card>

        <Card title="Hasil" delay={100}>
          {!result ? (
            <div className="grid h-full min-h-48 place-items-center rounded-2xl border-2 border-dashed border-line text-sm text-ink-soft">
              Hasil prediksi akan tampil di sini.
            </div>
          ) : (
            <div key={result.inference_ms} className="animate-pop">
              <div className="flex items-center gap-4">
                <Gauge value={result.confidence} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Prediksi</p>
                  <p className="text-4xl font-extrabold capitalize">{result.prediction}</p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Waktu inferensi {result.inference_ms.toFixed(1)} ms
                  </p>
                </div>
              </div>

              {result.confidence < 0.6 && (
                <p className="mt-4 rounded-xl border-2 border-ink bg-amber-100 px-3 py-2 text-sm">
                  Keyakinan model rendah. Coba foto dengan satu objek, latar polos, dan cahaya merata.
                </p>
              )}

              <div className="mt-5">
                <Bars probabilities={result.probabilities} />
              </div>
              <p className="mt-4 text-xs text-ink-soft">
                Confidence adalah keyakinan model pada satu gambar, bukan akurasi model. Akurasi ada di
                halaman Model Evaluation.
              </p>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}