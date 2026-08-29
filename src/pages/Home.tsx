import { useNavigate } from "react-router";
import { useInView } from "../hooks/useInView";

const ACCENT = "#b45309";
const TINT   = "#fffbeb";
const TINT2  = "#fef3c7";

const cards = [
  {
    badge: "Formation",
    icon: "◎",
    title: "Génie Logiciel, Réseaux & Systèmes",
    body: "Institut Supérieur de Management, Dakar. Après un parcours au Prytanée Militaire de Saint-Louis.",
    cta: "Voir le parcours",
    to: "/parcours",
  },
  {
    badge: "Compétences",
    icon: "◈",
    title: "Web & réseaux",
    body: "HTML/CSS, Python, PHP, SQL et une base solide en networking — en progression continue.",
    cta: "Voir les compétences",
    to: "/competences",
  },
  {
    badge: "Passion",
    icon: "⛨",
    title: "Cybersécurité",
    body: "Une attirance particulière pour la sécurité des systèmes et des réseaux, au cœur de ma veille techno.",
    cta: "Voir les projets",
    to: "/projets",
  },
  {
    badge: "Disponibilité",
    icon: "◉",
    title: "En recherche de stage",
    body: "À la recherche d'une première expérience en entreprise pour progresser sur le terrain.",
    cta: "Me contacter",
    to: "/contact",
  },
];

// Duplicate for seamless loop
const marqueeItems = [...cards, ...cards];

function MarqueeCard({
  badge, icon, title, body, cta, to, navigate,
}: (typeof cards)[0] & { navigate: (p: string) => void }) {
  return (
    <div
      className="group flex flex-col justify-between w-72 shrink-0 mr-4 p-6 rounded-2xl border cursor-default transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      style={{ backgroundColor: TINT, borderColor: `${ACCENT}22` }}
    >
      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg" style={{ color: ACCENT }}>{icon}</span>
          <span
            className="text-xs font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full"
            style={{ backgroundColor: TINT2, color: ACCENT }}
          >
            {badge}
          </span>
        </div>
        <h3
          className="text-lg text-neutral-900 mb-2 leading-snug"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h3>
        <p className="text-sm text-neutral-500 leading-relaxed">{body}</p>
      </div>
      <button
        onClick={() => navigate(to)}
        className="mt-5 self-start text-sm font-semibold transition-colors"
        style={{ color: ACCENT }}
      >
        {cta} →
      </button>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const ref = useInView();

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="pt-24 pb-20">
          <p
            className="animate-slide-right text-xs font-semibold tracking-widest uppercase mb-8 flex items-center gap-2"
            style={{ color: ACCENT, animationDelay: "0ms" }}
          >
            <span className="inline-block w-6 h-px" style={{ backgroundColor: ACCENT }} />
            Portfolio Professionnel
          </p>

          <h1
            className="animate-fade-up text-[clamp(3rem,9vw,6.5rem)] leading-[1.02] tracking-tight text-neutral-900 mb-6"
            style={{ fontFamily: "var(--font-display)", animationDelay: "80ms" }}
          >
            Yénoufoudima<br />
            <em className="not-italic" style={{ color: ACCENT }}>Mohamed Haro.</em>
          </h1>

          <p
            className="animate-fade-up text-2xl sm:text-3xl text-neutral-500 font-light mb-5"
            style={{ fontFamily: "var(--font-display)", animationDelay: "160ms" }}
          >
            Étudiant en Génie Logiciel, Réseaux &amp; Systèmes
          </p>

          <p
            className="animate-fade-up text-base text-neutral-600 leading-relaxed max-w-lg mb-10"
            style={{ animationDelay: "240ms" }}
          >
            Passionné d'informatique, avec une attirance particulière pour la
            cybersécurité. J'aime comprendre comment les systèmes et les
            réseaux fonctionnent, pour ensuite apprendre à les concevoir et
            les sécuriser.
          </p>

          <div className="animate-fade-up flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
            <button
              onClick={() => navigate("/projets")}
              className="px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-95"
              style={{ backgroundColor: ACCENT }}
            >
              Voir mes projets
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="px-7 py-3.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 hover:scale-[1.02] active:scale-95"
              style={{ borderColor: ACCENT, color: ACCENT }}
            >
              Me contacter
            </button>
          </div>
        </section>
      </div>

      {/* Marquee strip — full width, outside the centered container */}
      <div className="animate-fade-in py-10 border-y overflow-hidden" style={{ borderColor: `${ACCENT}18`, animationDelay: "400ms" }}>
        {/* Label */}
        <p className="text-center text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: `${ACCENT}88` }}>
          En un coup d'œil
        </p>

        <div className="marquee-track">
          {marqueeItems.map((card, i) => (
            <MarqueeCard key={i} {...card} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* Bottom breathing room */}
      <div className="pb-24" />
    </div>
  );
}
