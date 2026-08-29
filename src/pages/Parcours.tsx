import { useInView } from "../hooks/useInView";

const ACCENT = "#166534";
const TINT   = "#f0fdf4";
const TINT2  = "#dcfce7";
const LIGHT  = "#bbf7d0";

type Item = { year: string; title: string; institution: string; description: string; tag: string };

const formation: Item[] = [
  {
    year: "2018",
    title: "Prytanée Militaire de Saint-Louis",
    institution: "Saint-Louis, Sénégal",
    description: "Scolarité secondaire dans un cadre d'excellence et de discipline (2018–2025) — rigueur, esprit critique et goût du travail en équipe.",
    tag: "Secondaire",
  },
  {
    year: "2025",
    title: "Institut Supérieur de Management",
    institution: "Dakar, Sénégal",
    description: "Formation en Génie Logiciel, Réseaux et Systèmes. Apprentissage du développement, de l'administration réseau et des fondamentaux systèmes.",
    tag: "En cours",
  },
];

const certifications: Item[] = [
  {
    year: "26",
    title: "Badges & certifications",
    institution: "Credly",
    description: "Certifications en cours d'obtention, consultables sur mon profil Credly public.",
    tag: "Voir le profil",
  },
];

function AlternatingItem({ item, index }: { item: Item; index: number }) {
  const even = index % 2 === 0;
  return (
    <div
      className="animate-fade-up group grid md:grid-cols-2 gap-6 items-start"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`flex ${even ? "md:justify-end md:order-1" : "md:order-2"}`}>
        <div className="relative">
          <span
            className="absolute -top-4 left-0 text-[5rem] font-bold leading-none select-none pointer-events-none"
            style={{ color: `${ACCENT}0e`, fontFamily: "var(--font-display)" }}
          >
            {item.year}
          </span>
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3"
            style={{ backgroundColor: TINT2, color: ACCENT }}
          >
            {item.tag}
          </span>
          <p className="text-3xl font-bold" style={{ color: `${ACCENT}40`, fontFamily: "var(--font-display)" }}>
            {item.year}
          </p>
        </div>
      </div>

      <div className={even ? "md:order-2" : "md:order-1"}>
        <div
          className="p-6 rounded-2xl border transition-all duration-300 hover:shadow-md hover:-translate-y-1"
          style={{ backgroundColor: TINT, borderColor: `${ACCENT}20` }}
        >
          <div
            className="h-0.5 w-8 rounded-full mb-4 transition-all duration-300 group-hover:w-full"
            style={{ backgroundColor: ACCENT }}
          />
          <h3
            className="text-xl text-neutral-900 leading-snug mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item.title}
          </h3>
          <p className="text-xs font-medium mb-3" style={{ color: `${ACCENT}99` }}>
            {item.institution}
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 mt-6 w-3 h-3 rounded-full border-2 border-white transition-transform duration-200 group-hover:scale-150"
        style={{ backgroundColor: ACCENT }}
      />
    </div>
  );
}

export default function Parcours() {
  const ref = useInView();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="max-w-5xl mx-auto px-6 pt-20">
      <p
        className="animate-slide-right text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"
        style={{ color: ACCENT }}
      >
        <span className="inline-block w-6 h-px" style={{ backgroundColor: ACCENT }} />
        Mon parcours
      </p>
      <h1
        className="animate-fade-up text-5xl sm:text-6xl text-neutral-900 mb-4 leading-tight"
        style={{ fontFamily: "var(--font-display)", animationDelay: "80ms" }}
      >
        Formations &{" "}
        <em className="not-italic" style={{ color: ACCENT }}>Certifications</em>
      </h1>
      <p
        className="animate-fade-up text-base text-neutral-500 leading-relaxed max-w-lg mb-20"
        style={{ animationDelay: "160ms" }}
      >
        Un aperçu de mon parcours académique, du secondaire militaire aux réseaux et systèmes.
      </p>

      {/* Formation */}
      <section className="mb-24">
        <div className="flex items-center gap-4 mb-12">
          <div
            className="animate-slide-right w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: ACCENT }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <h2
            className="animate-fade-up text-3xl text-neutral-900"
            style={{ fontFamily: "var(--font-display)", animationDelay: "0ms" }}
          >
            Formation académique
          </h2>
        </div>

        <div className="relative flex flex-col gap-12">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ backgroundColor: `${ACCENT}20` }}
          />
          {formation.map((item, i) => (
            <div key={item.title} className="relative">
              <AlternatingItem item={item} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-16">
        <div className="flex items-center gap-4 mb-10">
          <div
            className="animate-slide-right w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: ACCENT }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M6 20v-2a6 6 0 0112 0v2" />
            </svg>
          </div>
          <h2
            className="animate-fade-up text-3xl text-neutral-900"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Certifications
          </h2>
        </div>
        <a
          href="https://www.credly.com/users/yenoufoudima-mohamed-cheik-tidiane-haro/badges"
          target="_blank"
          rel="noreferrer"
        >
          {certifications.map((item, i) => (
            <div
              key={item.title}
              className="animate-scale-up group flex items-start gap-4 p-5 rounded-2xl border transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              style={{ animationDelay: `${i * 80}ms`, backgroundColor: TINT, borderColor: `${ACCENT}20` }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0"
                style={{ backgroundColor: ACCENT }}
              >
                {item.year}
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-800 leading-snug mb-0.5">{item.title}</p>
                <p className="text-xs mb-2" style={{ color: `${ACCENT}88` }}>{item.institution}</p>
                <p className="text-xs text-neutral-500 leading-relaxed">{item.description}</p>
              </div>
              <span
                className="ml-auto shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full self-start"
                style={{ backgroundColor: LIGHT, color: ACCENT }}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </a>
      </section>

      {/* Honest note about professional experience */}
      <section
        className="animate-fade-up p-6 rounded-2xl border border-dashed"
        style={{ borderColor: `${ACCENT}40`, backgroundColor: `${ACCENT}06` }}
      >
        <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: ACCENT }}>
          Note
        </p>
        <p className="text-sm text-neutral-600 leading-relaxed max-w-xl">
          Je n'ai pas encore d'expérience en entreprise — je suis activement
          à la recherche d'un stage ou d'une première opportunité pour
          mettre mes compétences en pratique et continuer à apprendre sur
          le terrain.
        </p>
      </section>
    </div>
  );
}
