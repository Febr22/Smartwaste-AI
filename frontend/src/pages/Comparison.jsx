import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts";
import { Card, PageTitle } from "../components/ui";
import { MODELS, pct } from "../data/metrics";

const METRICS = [
  { id: "acc", label: "Akurasi", get: (m) => +(m.acc * 100).toFixed(2), unit: "%", domain: [0, 100] },
  { id: "f1", label: "F1 macro", get: (m) => +(m.f1 * 100).toFixed(2), unit: "%", domain: [0, 100] },
  { id: "params", label: "Parameter", get: (m) => m.params, unit: " juta", domain: [0, "auto"] },
  { id: "cpuMs", label: "Inferensi CPU", get: (m) => m.cpuMs, unit: " ms", domain: [0, "auto"] },
];
const FILLS = ["#dbe7f0", "#9af27a"];

export default function Comparison() {
  const [metricId, setMetricId] = useState("acc");
  const metric = METRICS.find((m) => m.id === metricId);
  const data = MODELS.map((m) => ({ name: m.name, value: metric.get(m) }));

  return (
    <>
      <PageTitle
        title="Perbandingan Model"
        sub="Data uji yang sama, rerata dan simpangan baku dari 3 seed (42, 123, 2024)."
      />
      <Card title="Pilih metrik">
        <div className="mb-4 flex flex-wrap gap-2">
          {METRICS.map((m) => (
            <button
              key={m.id}
              onClick={() => setMetricId(m.id)}
              className={`rounded-xl border-2 border-ink px-4 py-2 text-sm font-bold transition hover:-translate-y-0.5 ${
                metricId === m.id ? "bg-ink text-white" : "bg-white hover:bg-lime"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 24 }}>
              <XAxis dataKey="name" tick={{ fill: "#1c3f5e", fontWeight: 600 }} />
              <YAxis domain={metric.domain} tick={{ fill: "#1c3f5e" }} />
              <Tooltip
                formatter={(v) => v.toLocaleString("id-ID") + metric.unit}
                contentStyle={{ border: "2px solid #1c3f5e", borderRadius: 12 }}
              />
              <Bar dataKey="value" radius={[10, 10, 0, 0]} stroke="#1c3f5e" strokeWidth={2}>
                {data.map((d, i) => (
                  <Cell key={d.name} fill={FILLS[i]} />
                ))}
                <LabelList
                  dataKey="value"
                  position="top"
                  formatter={(v) => v.toLocaleString("id-ID") + metric.unit}
                  style={{ fill: "#1c3f5e", fontWeight: 700 }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {(metric.id === "params" || metric.id === "cpuMs") && (
          <p className="mt-2 text-xs text-ink-soft">Pada metrik ini, nilai yang lebih kecil lebih ringan.</p>
        )}
      </Card>

      <Card title="Tabel ringkas" delay={120} className="mt-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-ink text-left text-ink-soft">
              <th className="py-2">Model</th>
              <th>Akurasi</th>
              <th>F1 macro</th>
              <th>Param (M)</th>
              <th>Inferensi CPU (ms)</th>
            </tr>
          </thead>
          <tbody>
            {MODELS.map((m) => (
              <tr key={m.name} className="border-b border-ink/15 transition last:border-0 hover:bg-lime-soft">
                <td className="py-3 font-bold">{m.name}</td>
                <td>{pct(m.acc)} ± {pct(m.accSd)}</td>
                <td>{pct(m.f1)} ± {pct(m.f1Sd)}</td>
                <td>{m.params.toLocaleString("id-ID")}</td>
                <td>{m.cpuMs.toLocaleString("id-ID")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}