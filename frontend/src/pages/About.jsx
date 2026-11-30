import { Card, PageTitle } from "../components/ui";

const ROWS = [
  ["Dataset", "TrashNet (Hugging Face: garythung/trashnet), 6 kelas"],
  ["Model 1", "CNN baseline dari nol, 1,24 juta parameter"],
  ["Model 2", "EfficientNetB0 dengan transfer learning dan fine-tuning, 4,06 juta parameter"],
  ["Pra-pemrosesan", "RGB, exif_transpose, resize 224 x 224 bicubic, float32 rentang 0 sampai 255"],
  ["Pelatihan", "Google Colab GPU T4, 9 run, seed 42, 123, 2024"],
  ["Framework", "TensorFlow 2.21.0 dan Keras 3.13.2"],
  ["Serving", "FastAPI (/health, /models, /predict) dan antarmuka React"],
];

const LIMITS = [
  "Dataset berisi foto satu objek dengan latar bersih, sehingga akurasi pada foto berlatar ramai atau objek bertumpuk dapat lebih rendah.",
  "Model hanya mengenali enam kelas. Objek di luar kelas tersebut tetap dipetakan ke salah satunya.",
  "Confidence menunjukkan keyakinan model pada satu gambar, bukan akurasi model secara keseluruhan.",
  "Waktu inferensi pada aplikasi bergantung perangkat dan dapat lebih lambat dari hasil pengukuran di notebook.",
];

export default function About() {
  return (
    <>
      <PageTitle title="Tentang Model" />
      <Card>
        <dl className="text-sm">
          {ROWS.map(([k, v]) => (
            <div
              key={k}
              className="grid gap-1 rounded-lg px-2 py-3 transition hover:bg-lime-soft sm:grid-cols-[180px_1fr]"
            >
              <dt className="font-bold">{k}</dt>
              <dd className="text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card title="Keterbatasan" delay={120} className="mt-5">
        <ul className="list-disc space-y-2 pl-5 text-sm">
          {LIMITS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Card>
    </>
  );
}