import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";

const navItems = [
  { label: "Accueil",      to: "/",            accent: "#b45309" },
  { label: "Parcours",     to: "/parcours",    accent: "#166534" },
  { label: "Compétences",  to: "/competences", accent: "#6d28d9" },
  { label: "Projets",      to: "/projets",     accent: "#c2410c" },
  { label: "Contact",      to: "/contact",     accent: "#0e7490" },
];

function usePageAccent() {
  const { pathname } = useLocation();
  const match = navItems.find((n) =>
    n.to === "/" ? pathname === "/" : pathname.startsWith(n.to)
  );
  return match?.accent ?? "#b45309";
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const accent = usePageAccent();

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b"
      style={{ borderColor: `${accent}22` }}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo + photo */}
        <NavLink
          to="/"
          className="shrink-0 flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          {/* Avatar */}
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden border-2 transition-colors duration-300 shrink-0"
            style={{ borderColor: accent }}
          >
            {/* Replace this div content with an <img> tag when you have a real photo */}
            <div
              className="w-full h-full flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              YH
            </div>
          </div>

          <span
            className="text-xl tracking-tight text-neutral-900"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Yénoufoudima Haro
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navItems.map(({ label, to, accent: a }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  isActive ? "text-white" : "text-neutral-500 hover:text-neutral-800"
                }`
              }
              style={({ isActive }) =>
                isActive ? { backgroundColor: a } : { backgroundColor: "transparent" }
              }
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={() => navigate("/projets")}
            className="ml-3 px-4 py-1.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: accent }}
          >
            Voir mes projets
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-neutral-600"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-2" style={{ borderColor: `${accent}22` }}>
          {navItems.map(({ label, to, accent: a }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? "text-white" : "text-neutral-600"
                }`
              }
              style={({ isActive }) => isActive ? { backgroundColor: a } : {}}
            >
              {label}
            </NavLink>
          ))}
          <button
            onClick={() => { navigate("/projets"); setMenuOpen(false); }}
            className="mt-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white text-left"
            style={{ backgroundColor: accent }}
          >
            Voir mes projets
          </button>
        </div>
      )}

      <div className="h-px w-full" style={{ background: `linear-gradient(to right, ${accent}55, ${accent}11, transparent)` }} />
    </header>
  );
}
