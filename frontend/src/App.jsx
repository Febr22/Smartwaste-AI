import { useEffect, useState } from "react";
import { getHealth } from "./lib/api";
import Overview from "./pages/Overview";
import Classification from "./pages/Classification";
import Comparison from "./pages/Comparison";
import Evaluation from "./pages/Evaluation";
import About from "./pages/About";

const PAGES = [
  { id: "overview", label: "Overview", C: Overview },
  { id: "classification", label: "Classification", C: Classification },
  { id: "comparison", label: "Model Comparison", C: Comparison },
  { id: "evaluation", label: "Model Evaluation", C: Evaluation },
  { id: "about", label: "About Model", C: About },
];

export default function App() {
  const [page, setPage] = useState("overview");
  const [online, setOnline] = useState(null);

  useEffect(() => {
    getHealth().then(() => setOnline(true)).catch(() => setOnline(false));
  }, []);

  const Current = PAGES.find((p) => p.id === page).C;

  return (
    <div className="relative min-h-screen overflow-x-hidden md:flex">
      <div
        aria-hidden
        className="pointer-events-none fixed -right-24 -top-24 h-80 w-80 animate-float-slow rounded-full bg-lime/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -bottom-32 left-1/3 h-72 w-72 animate-float rounded-full bg-lime/30 blur-3xl"
      />

      <aside className="relative z-10 border-b-2 border-ink bg-white p-4 md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r-2">
        <img src="/logo.webp" alt="Smart Waste" className="mx-auto h-16 w-auto md:h-24" />
        <nav className="mt-4 flex gap-2 overflow-x-auto pb-1 md:flex-col">
          {PAGES.map((p) => (
            <button
              key={p.id}
              onClick={() => setPage(p.id)}
              className={`whitespace-nowrap rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition ${
                page === p.id
                  ? "border-ink bg-lime"
                  : "border-transparent hover:border-ink hover:bg-lime-soft"
              }`}
            >
              {p.label}
            </button>
          ))}
        </nav>
        <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink-soft">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              online ? "animate-pulse bg-leaf" : online === false ? "bg-red-500" : "bg-ink-soft"
            }`}
          />
          {online === null ? "Memeriksa API" : online ? "API terhubung" : "API tidak terhubung"}
        </p>
      </aside>

      <main className="relative z-10 mx-auto w-full max-w-5xl p-4 md:p-8">
        <div key={page}>
          <Current go={setPage} />
        </div>
      </main>
    </div>
  );
}