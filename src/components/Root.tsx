import { Outlet, useLocation } from "react-router";
import Header from "./Header";

const pageAccents: Record<string, string> = {
  "/":            "#b45309",
  "/parcours":    "#166534",
  "/competences": "#6d28d9",
  "/projets":     "#c2410c",
  "/contact":     "#0e7490",
};

export default function Root() {
  const { pathname } = useLocation();
  const key = Object.keys(pageAccents).find((k) =>
    k === "/" ? pathname === "/" : pathname.startsWith(k)
  ) ?? "/";
  const accent = pageAccents[key];

  return (
    <div className="min-h-full flex flex-col bg-white antialiased" style={{ fontFamily: "var(--font-sans)" }}>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="mt-24 py-8 border-t" style={{ borderColor: `${accent}22` }}>
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-lg text-neutral-800" style={{ fontFamily: "var(--font-display)" }}>
            Yénoufoudima Haro
          </span>
          <span className="text-sm text-neutral-400">© 2026 HARO Yénoufoudima Mohamed Cheik Tidiane</span>
        </div>
      </footer>
    </div>
  );
}
