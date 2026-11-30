import { useState } from "react";
import { Card, Stat, Button } from "../components/ui";
import { CLASSES, CLASS_INFO, MODELS } from "../data/metrics";

const idPct = (v) =>
  v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";

export default function Overview({ go }) {
  const best = MODELS[1];
  const [active, setActive] = useState("plastic");

  return (
    <>
      <div className="relative animate-rise overflow-hidden rounded-3xl border-2 border-ink bg-lime p-6 md:p-10">
        <span aria-hidden className="absolute right-8 top-8 hidden h-24 w-24 animate-float rounded-full border-2 border-ink bg-white md:block" />
        <span aria-hidden className="absolute bottom-8 right-32 hidden h-14 w-14 rotate-12 animate-float-slow rounded-2xl border-2 border-ink bg-lime-soft md:block" />
        <span aria-hidden className="absolute bottom-24 right-10 hidden h-8 w-20 animate-float rounded-full border-2 border-ink bg-ink md:block" />

        <p className="text-xs font-bold uppercase tracking-widest">Tugas Besar Deep Learning</p>
        <h1 className="mt-2 max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">
          Pilah sampah lebih cepat dengan bantuan AI
        </h1>
        <p className="mt-3 max-w-lg text-sm md:text-base">
          Unggah foto sampah dan model mengenali jenisnya dalam hitungan detik. CNN baseline
          dibandingkan dengan EfficientNetB0 pada dataset TrashNet.
        </p>
        <Button tone="onLime" className="mt-6" onClick={() => go("classification")}>
          Coba klasifikasi
        </Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Jumlah kelas" to={CLASSES.length} delay={80} />
        <Stat label="Model dibandingkan" to={MODELS.length} delay={160} />
        <Stat label="Akurasi terbaik" to={best.acc * 100} format={idPct} note={best.name} delay={240} />
        <Stat label="F1 macro terbaik" to={best.f1 * 100} format={idPct} note="Rerata 3 seed" delay={320} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card title="Masalah bisnis" delay={120}>
          <p className="text-sm leading-relaxed">
            Pemilahan sampah di TPS3R, bank sampah, dan fasilitas daur ulang masih banyak dilakukan
            manual, sehingga lambat, tidak konsisten, dan berisiko bagi petugas. Sampah daur ulang
            yang terkontaminasi juga turun nilai jualnya. Model klasifikasi citra menjadi dasar
            asisten pemilahan berbasis kamera atau aplikasi web.
          </p>
        </Card>
        <Card title="Kenali kelas sampah" delay={200}>
          <div className="flex flex-wrap gap-2">
            {CLASSES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-xl border-2 border-ink px-4 py-2 text-sm font-bold capitalize transition hover:-translate-y-0.5 ${
                  active === c ? "bg-ink text-white" : "bg-white hover:bg-lime"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div key={active} className="mt-4 animate-pop rounded-xl border-2 border-ink bg-lime-soft p-4 text-sm">
            <b className="capitalize">{active}</b>
            <p className="mt-1">{CLASS_INFO[active]}</p>
          </div>
        </Card>
      </div>
    </>
  );
}