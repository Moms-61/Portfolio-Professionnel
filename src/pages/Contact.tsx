import { useState } from "react";
import { useInView } from "../hooks/useInView";

const ACCENT = "#0e7490";
const TINT   = "#ecfeff";
const TINT2  = "#cffafe";

const links = [
  {
    label: "Email",
    value: "haromohamed727@gmail.com",
    href: "mailto:haromohamed727@gmail.com",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yénoufoudima-haro",
    href: "https://www.linkedin.com/in/y%C3%A9noufoudima-mohamed-cheik-tidiane-haro-3275a3381/",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/Moms-61",
    href: "https://github.com/Moms-61",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
      </svg>
    ),
  },
  {
    label: "Téléphone",
    value: "+221 76 684 64 87",
    href: "tel:+221766846487",
    icon: (
      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.5a1 1 0 01-.23 1.01L8.5 10.5a11 11 0 005 5l1.31-2c.3-.43.82-.6 1.3-.43l4.5 1.5c.44.15.69.57.69 1V19a2 2 0 01-2 2A18 18 0 013 5z" />
      </svg>
    ),
  },
];

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xaeynpvv";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const ref = useInView();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target as HTMLFormElement),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const sent = status === "sent";

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="max-w-5xl mx-auto px-6 pt-20">
      <p
        className="animate-slide-right text-xs font-semibold tracking-widest uppercase mb-4 flex items-center gap-2"
        style={{ color: ACCENT, animationDelay: "0ms" }}
      >
        <span className="inline-block w-6 h-px" style={{ backgroundColor: ACCENT }} />
        Contact
      </p>
      <h1
        className="animate-fade-up text-5xl sm:text-6xl text-neutral-900 mb-4 leading-tight"
        style={{ fontFamily: "var(--font-display)", animationDelay: "80ms" }}
      >
        Travaillons{" "}
        <em className="not-italic" style={{ color: ACCENT }}>ensemble</em>
      </h1>
      <p
        className="animate-fade-up text-base text-neutral-500 leading-relaxed max-w-lg mb-16"
        style={{ animationDelay: "160ms" }}
      >
        Je suis ouvert aux opportunités de stage, d'emploi ou de collaboration.
        N'hésitez pas à me contacter — je réponds sous 48h.
      </p>

      <div className="grid lg:grid-cols-2 gap-14 pb-10">
        {/* Info */}
        <section>
          <h2
            className="animate-slide-right text-2xl text-neutral-900 mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Coordonnées
          </h2>
          <div className="flex flex-col gap-3">
            {links.map(({ label, value, href, icon }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="animate-fade-up group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:shadow-sm hover:-translate-y-0.5"
                style={{
                  animationDelay: `${200 + i * 80}ms`,
                  backgroundColor: TINT,
                  borderColor: `${ACCENT}22`,
                }}
              >
                <span
                  className="transition-colors duration-200"
                  style={{ color: `${ACCENT}88` }}
                >
                  {icon}
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-400 mb-0.5">{label}</p>
                  <p className="text-sm font-semibold" style={{ color: ACCENT }}>{value}</p>
                </div>
                <svg
                  className="w-3.5 h-3.5 ml-auto transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: `${ACCENT}50` }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            ))}
          </div>
        </section>

        {/* Form */}
        <section>
          <h2
            className="animate-slide-right text-2xl text-neutral-900 mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Envoyer un message
          </h2>

          {sent ? (
            <div
              className="animate-scale-up p-8 rounded-2xl border text-center"
              style={{ backgroundColor: TINT, borderColor: `${ACCENT}30` }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: TINT2 }}
              >
                <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" style={{ color: ACCENT }}>
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-base font-semibold text-neutral-800 mb-1">Message envoyé !</p>
              <p className="text-sm text-neutral-500 mb-5">Je vous répondrai dans les plus brefs délais.</p>
              <button
                onClick={() => setStatus("idle")}
                className="text-sm font-semibold underline underline-offset-2"
                style={{ color: ACCENT }}
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="animate-fade-up flex flex-col gap-4" style={{ animationDelay: "200ms" }}>
              {[
                { id: "name",    label: "Nom complet",    type: "text",  placeholder: "Jean Dupont" },
                { id: "email",   label: "Adresse email",  type: "email", placeholder: "jean@exemple.fr" },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: `${ACCENT}cc` }}>
                    {label}
                  </label>
                  <input
                    id={id}
                    name={id}
                    type={type}
                    required
                    value={form[id as "name" | "email"]}
                    onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 text-sm text-neutral-900 border rounded-xl bg-white placeholder:text-neutral-300 outline-none transition-all duration-200"
                    style={{ borderColor: `${ACCENT}30` }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = ACCENT)}
                    onBlur={(e) => (e.currentTarget.style.borderColor = `${ACCENT}30`)}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: `${ACCENT}cc` }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Bonjour Mohamed, je souhaitais vous contacter au sujet de..."
                  className="w-full px-4 py-3 text-sm text-neutral-900 border rounded-xl bg-white placeholder:text-neutral-300 outline-none transition-all duration-200 resize-none"
                  style={{ borderColor: `${ACCENT}30` }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = ACCENT)}
                  onBlur={(e) => (e.currentTarget.style.borderColor = `${ACCENT}30`)}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-1 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-95 self-start disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ backgroundColor: ACCENT }}
              >
                {status === "sending" ? "Envoi en cours..." : "Envoyer le message →"}
              </button>
              {status === "error" && (
                <p className="text-sm text-red-600">
                  Une erreur est survenue — réessaie, ou écris-moi directement à{" "}
                  <a href="mailto:haromohamed727@gmail.com" className="underline">
                    haromohamed727@gmail.com
                  </a>
                  .
                </p>
              )}
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
