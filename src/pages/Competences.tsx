import { useInView } from "../hooks/useInView";

const ACCENT = "#6d28d9";
const TINT   = "#f5f3ff";
const TINT2  = "#ede9fe";
const LIGHT  = "#ddd6fe";

function Ring({ pct, size = 80, stroke = 5 }: { pct: number; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`${ACCENT}18`} strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={ACCENT}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)" }}
      />
    </svg>
  );
}

const featuredSkills = [
  { name: "HTML / CSS",  pct: 60 },
  { name: "Networking",  pct: 50 },
  { name: "Python",      pct: 40 },
  { name: "PHP",         pct: 30 },
  { name: "SQL",         pct: 30 },
];

const categories = [
  {
    label: "Langages & Web",
    skills: ["HTML", "CSS", "Python", "PHP", "SQL"],
  },
  {
    label: "Réseaux & Systèmes",
    skills: ["Networking", "Architecture réseau", "Linux (bases)"],
  },
  {
    label: "Outils & Design",
    skills: ["Figma", "Git", "VS Code", "Outils Adobe", "Jupyter Notebook", "Antigravity"],
  },
];

const soft = [
  { emoji: "💬", label: "Communication",    detail: "À l'aise pour échanger des idées clairement, à l'oral comme à l'écrit." },
  { emoji: "👂", label: "Écoute active",     detail: "Je prends le temps de comprendre avant de répondre ou d'agir." },
  { emoji: "🤝", label: "Travail en équipe", detail: "Habitué au collectif depuis le Prytanée militaire — coopération et fiabilité." },
  { emoji: "🔄", label: "Adaptabilité",      detail: "Capable de m'ajuster rapidement à de nouveaux outils et contextes." },
  { emoji: "🔍", label: "Esprit critique",   detail: "J'aime questionner, vérifier, et ne pas prendre les choses pour acquises." },
  { emoji: "🎯", label: "Leadership",        detail: "Sens de l'initiative et de la responsabilité au sein d'un groupe." },
];

export default function Competences() {
  const ref = useInView();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="max-w-5xl mx-auto px-6 pt-20">

      <p
        className="animate-slide-right text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"
        style={{ color: ACCENT }}
      >
        <span className="inline-block w-6 h-px" style={{ backgroundColor: ACCENT }} />
        Mes compétences
      </p>
      <h1
        className="animate-fade-up text-5xl sm:text-6xl text-neutral-900 mb-4 leading-tight"
        style={{ fontFamily: "var(--font-display)", animationDelay: "80ms" }}
      >
        Savoir-faire &{" "}
        <em className="not-italic" style={{ color: ACCENT }}>Savoir-être</em>
      </h1>
      <p
        className="animate-fade-up text-base text-neutral-500 leading-relaxed max-w-lg mb-16"
        style={{ animationDelay: "160ms" }}
      >
        Des compétences techniques encore en construction, un socle réseau
        déjà solide, et des qualités humaines cultivées par un parcours exigeant.
      </p>

      <section className="mb-20">
        <h2
          className="animate-slide-right text-2xl text-neutral-900 mb-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Niveau actuel
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {featuredSkills.map(({ name, pct }, i) => (
            <div
              key={name}
              className="animate-scale-up group flex flex-col items-center gap-3 p-6 rounded-2xl border text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              style={{ animationDelay: `${i * 80}ms`, backgroundColor: TINT, borderColor: `${ACCENT}20` }}
            >
              <div className="relative">
                <Ring pct={pct} size={72} stroke={5} />
                <span
                  className="absolute inset-0 flex items-center justify-center text-sm font-bold"
                  style={{ color: ACCENT }}
                >
                  {pct}%
                </span>
              </div>
              <p className="text-sm font-semibold text-neutral-700">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2
          className="animate-slide-right text-2xl text-neutral-900 mb-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Domaines & Outils
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(({ label, skills }, i) => (
            <div
              key={label}
              className="animate-fade-up group p-5 rounded-2xl border transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              style={{ animationDelay: `${i * 70}ms`, backgroundColor: "white", borderColor: `${ACCENT}18` }}
            >
              <div
                className="h-0.5 w-8 rounded-full mb-4 transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: ACCENT }}
              />
              <p
                className="text-sm font-bold mb-3 uppercase tracking-wider"
                style={{ color: ACCENT }}
              >
                {label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ backgroundColor: TINT2, color: `${ACCENT}cc` }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2
          className="animate-slide-right text-2xl text-neutral-900 mb-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Qualités humaines
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {soft.map(({ emoji, label, detail }, i) => (
            <div
              key={label}
              className="animate-scale-up group flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              style={{ animationDelay: `${i * 70}ms`, borderColor: `${ACCENT}18`, backgroundColor: TINT }}
            >
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-base"
                style={{ backgroundColor: LIGHT }}
              >
                {emoji}
              </span>
              <div>
                <p className="text-sm font-semibold text-neutral-800 mb-0.5">{label}</p>
                <p className="text-xs text-neutral-500 leading-relaxed">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
