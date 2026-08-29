import { useState } from "react";
import { useInView } from "../hooks/useInView";

const ACCENT = "#c2410c";
const TINT   = "#fff7ed";
const TINT2  = "#ffedd5";

type Project = {
  title: string;
  description: string;
  tech: string[];
  result: string;
  type: string;
  year: string;
};

const projects: Project[] = [
  {
    title: "Suivi de dépenses",
    type: "Projet personnel",
    year: "2026",
    description:
      "Application web de gestion financière personnelle : enregistrer, organiser et analyser ses dépenses au quotidien pour mieux contrôler son budget, via une interface simple et intuitive. Fonctionnalités : ajout / modification / suppression d'une dépense (montant, date, catégorie, description), classement par catégorie, calcul du total et du solde restant, visualisation graphique, filtrage par période ou catégorie.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "Chart.js", "JWT"],
    result: "M'a permis de renforcer mes compétences en développement web, gestion de données, logique métier et création d'une interface claire orientée utilisateur.",
  },
];

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className="animate-fade-up group border-b cursor-pointer transition-colors duration-200"
      style={{ animationDelay: `${200 + index * 100}ms`, borderColor: `${ACCENT}18` }}
      onClick={() => setOpen((v) => !v)}
    >
      {/* Collapsed row */}
      <div
        className="flex items-center gap-6 py-6 transition-all duration-200"
        style={open ? { paddingBottom: "8px" } : {}}
      >
        {/* Number */}
        <span
          className="text-3xl font-bold shrink-0 tabular-nums transition-colors duration-200"
          style={{
            fontFamily: "var(--font-display)",
            color: open ? ACCENT : `${ACCENT}30`,
          }}
        >
          {num}
        </span>

        {/* Title + type */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2
              className="text-xl sm:text-2xl text-neutral-900 leading-tight transition-colors duration-200"
              style={{
                fontFamily: "var(--font-display)",
                color: open ? ACCENT : undefined,
              }}
            >
              {project.title}
            </h2>
            <span className="text-xs text-neutral-400 font-medium">{project.type} · {project.year}</span>
          </div>
        </div>

        {/* Tech pills — hidden when open */}
        {!open && (
          <div className="hidden sm:flex flex-wrap gap-1.5 shrink-0">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ backgroundColor: TINT2, color: `${ACCENT}cc` }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Arrow */}
        <svg
          className="w-5 h-5 shrink-0 transition-transform duration-300"
          style={{ color: ACCENT, transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>

      {/* Expanded content */}
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? "400px" : "0px", opacity: open ? 1 : 0 }}
      >
        <div
          className="ml-14 mb-6 p-6 rounded-2xl border"
          style={{ backgroundColor: TINT, borderColor: `${ACCENT}20` }}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: ACCENT }}>
                Description
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">{project.description}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: ACCENT }}>
                Résultat
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">{project.result}</p>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: ACCENT }}>
                Technologies
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ backgroundColor: TINT2, color: `${ACCENT}cc` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projets() {
  const ref = useInView();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="max-w-5xl mx-auto px-6 pt-20">
      <p
        className="animate-slide-right text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"
        style={{ color: ACCENT }}
      >
        <span className="inline-block w-6 h-px" style={{ backgroundColor: ACCENT }} />
        Mes projets
      </p>
      <h1
        className="animate-fade-up text-5xl sm:text-6xl text-neutral-900 mb-4 leading-tight"
        style={{ fontFamily: "var(--font-display)", animationDelay: "80ms" }}
      >
        Réalisations &{" "}
        <em className="not-italic" style={{ color: ACCENT }}>Expérimentations</em>
      </h1>
      <p
        className="animate-fade-up text-base text-neutral-500 leading-relaxed max-w-lg mb-4"
        style={{ animationDelay: "160ms" }}
      >
        Cliquez sur un projet pour découvrir les détails, la stack et les résultats obtenus.
      </p>

      {/* Hint */}
      <p
        className="animate-fade-in text-xs font-medium mb-10"
        style={{ color: `${ACCENT}70`, animationDelay: "240ms" }}
      >
        ↓ {projects.length} projets — cliquer pour développer
      </p>

      {/* Top border */}
      <div className="border-t pb-10" style={{ borderColor: `${ACCENT}18` }}>
        {projects.map((p, i) => (
          <ProjectRow key={p.title} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}
