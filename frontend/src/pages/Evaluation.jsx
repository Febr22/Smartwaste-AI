import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts";
import { Card, PageTitle } from "../components/ui";
import { ABLATION, FIGURES } from "../data/metrics";

export default function Evaluation() {
  const [open, setOpen] = useState(null);
  const data = ABLATION.map((a) => ({ ...a, f1: +(a.f1 * 100).toFixed(2) }));

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <PageTitle title="Evaluasi Model" sub="Hasil eksperimen final pada data uji, termasuk studi ablasi." />
      <Card title="Studi ablasi (F1 macro, %)">
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 24 }}>
              <XAxis dataKey="name" tick={{ fill: "#1c3f5e", fontWeight: 600 }} />
              <YAxis domain={[70, 100]} tick={{ fill: "#1c3f5e" }} />
              <Tooltip contentStyle={{ border: "2px solid #1c3f5e", borderRadius: 12 }} />
              <Bar dataKey="f1" radius={[10, 10, 0, 0]} stroke="#1c3f5e" strokeWidth={2}>
                {data.map((d, i) => (
                  <Cell key={d.name} fill={i === data.length - 1 ? "#1c3f5e" : "#9af27a"} />
                ))}
                <LabelList
                  dataKey="f1"
                  position="top"
                  formatter={(v) => v.toLocaleString("id-ID") + "%"}
                  style={{ fill: "#1c3f5e", fontWeight: 700 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {FIGURES.map((f, i) => (
          <Card key={f.title} title={f.title} delay={80 * i}>
            <button
              onClick={() => setOpen(f)}
              className="block w-full cursor-zoom-in overflow-hidden rounded-xl border-2 border-ink"
            >
              <img src={f.src} alt={f.title} className="w-full transition duration-500 hover:scale-105" />
            </button>
          </Card>
        ))}
      </div>

      {open && (
        <div
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex animate-pop cursor-zoom-out items-center justify-center bg-ink/85 p-4"
        >
          <img
            src={open.src}
            alt={open.title}
            className="max-h-full max-w-full rounded-xl border-2 border-white bg-white"
          />
        </div>
      )}
    </>
  );
}