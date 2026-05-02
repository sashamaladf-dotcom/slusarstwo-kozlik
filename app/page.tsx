"use client";

import { useState } from "react";

const content = {
  pl: {
    nav: { about: "O firmie", services: "Usługi", clients: "Klienci", contact: "Kontakt" },
    hero: {
      tagline: "Precyzja w metalu od lat",
      sub: "Konstrukcje stalowe, balustrady, schody i usługi ślusarskie na terenie Opolszczyzny i Śląska.",
      cta: "Zobacz nasze usługi",
    },
    about: {
      title: "O firmie",
      text: "Ślusarstwo Kozlik to firma z wieloletnim doświadczeniem w branży metalowej. Realizujemy zamówienia wedle pomysłów klienta, a także według własnych projektów. Oferujemy również montaż wykonanych zamówień. Nasze realizacje można zobaczyć na terenie województwa opolskiego, śląskiego i dolnośląskiego.",
      stats: [
        { num: "7+", label: "Lat doświadczenia" },
        { num: "3", label: "Województwa" },
        { num: "7+", label: "Znanych klientów" },
      ],
    },
    services: {
      title: "Usługi",
      items: [
        { icon: "🏗️", title: "Konstrukcje hal", desc: "Stalowe konstrukcje hal przemysłowych i magazynowych — od projektu po montaż." },
        { icon: "🪜", title: "Schody i balustrady", desc: "Schody stalowe, balustrady i poręcze wykonywane według indywidualnych projektów." },
        { icon: "🌾", title: "Silosy i podnośniki", desc: "Podnośniki zbożowe, redlery i silosy dla branży rolniczej i spożywczej." },
        { icon: "🔧", title: "Usługi ślusarskie", desc: "Kompleksowe usługi ślusarskie — spawanie, cięcie, gięcie i obróbka metali." },
        { icon: "📐", title: "Projekt i montaż", desc: "Realizujemy zamówienia według pomysłu klienta lub własnego projektu wraz z montażem." },
        { icon: "🏭", title: "Konstrukcje dachowe", desc: "Konstrukcje dachowe hal przemysłowych i obiektów gospodarczych." },
      ],
    },
    clients: {
      title: "Zaufali nam",
      items: [
        { name: "Browar", location: "Strzelce Opolskie", work: "Schody, balustrady, usługi ślusarskie" },
        { name: "Serwis Ogumienia E. i J. Goczoł s.j.", location: "Strzelce Opolskie", work: "Konstrukcje hal dachowych" },
        { name: "Provimi Polska Sp. z o.o.", location: "Tworóg", work: "Podnośniki, redlery, silosy zbożowe" },
        { name: "Górnośląska Spółka Gazownictwa", location: "Zabrze / Opole", work: "Konstrukcje hal" },
        { name: "Blattin Sp. z o.o.", location: "Siedlec", work: "Konstrukcje hal" },
        { name: "Ekomoder", location: "Ozimek", work: "Konstrukcja hal" },
        { name: "Zakład Kamieniarski D. Mrozowski", location: "Ruda Śląska", work: "Konstrukcja hal" },
      ],
    },
    contact: {
      title: "Kontakt",
      desc: "Masz pytania? Napisz do nas — odpowiemy na wszystkie zapytania.",
      email: "kozlikmarcin@poczta.fm",
      regions: "Działamy na terenie województwa opolskiego, śląskiego i dolnośląskiego.",
    },
    footer: "Ślusarstwo Kozlik. Wszelkie prawa zastrzeżone.",
  },
  en: {
    nav: { about: "About", services: "Services", clients: "Clients", contact: "Contact" },
    hero: {
      tagline: "Precision in metal for years",
      sub: "Steel structures, railings, stairs and metalwork services across Opole and Silesia regions.",
      cta: "See our services",
    },
    about: {
      title: "About Us",
      text: "Ślusarstwo Kozlik is a company with many years of experience in the metalworking industry. We fulfill orders based on client ideas as well as our own designs. We also offer assembly of completed orders. Our projects can be found throughout the Opole, Silesian and Lower Silesian voivodeships.",
      stats: [
        { num: "7+", label: "Years of experience" },
        { num: "3", label: "Voivodeships" },
        { num: "7+", label: "Notable clients" },
      ],
    },
    services: {
      title: "Services",
      items: [
        { icon: "🏗️", title: "Hall Structures", desc: "Steel structures for industrial and warehouse halls — from design to assembly." },
        { icon: "🪜", title: "Stairs & Railings", desc: "Steel stairs, railings and handrails made to individual designs." },
        { icon: "🌾", title: "Silos & Elevators", desc: "Grain elevators, conveyors and silos for agricultural and food industries." },
        { icon: "🔧", title: "Metalwork Services", desc: "Comprehensive metalwork — welding, cutting, bending and metal processing." },
        { icon: "📐", title: "Design & Assembly", desc: "We execute orders per client's concept or own design, including assembly." },
        { icon: "🏭", title: "Roof Structures", desc: "Roof structures for industrial halls and agricultural buildings." },
      ],
    },
    clients: {
      title: "Our Clients",
      items: [
        { name: "Brewery", location: "Strzelce Opolskie", work: "Stairs, railings, metalwork" },
        { name: "Serwis Ogumienia E. i J. Goczoł s.j.", location: "Strzelce Opolskie", work: "Hall roof structures" },
        { name: "Provimi Polska Sp. z o.o.", location: "Tworóg", work: "Elevators, conveyors, grain silos" },
        { name: "Górnośląska Spółka Gazownictwa", location: "Zabrze / Opole", work: "Hall structures" },
        { name: "Blattin Sp. z o.o.", location: "Siedlec", work: "Hall structures" },
        { name: "Ekomoder", location: "Ozimek", work: "Hall structures" },
        { name: "Zakład Kamieniarski D. Mrozowski", location: "Ruda Śląska", work: "Hall structures" },
      ],
    },
    contact: {
      title: "Contact",
      desc: "Have questions? Write to us — we will answer all inquiries.",
      email: "kozlikmarcin@poczta.fm",
      regions: "We operate in the Opole, Silesian and Lower Silesian voivodeships.",
    },
    footer: "Ślusarstwo Kozlik. All rights reserved.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"pl" | "en">("pl");
  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#111827] text-slate-200">
      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-[#111827]/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-white tracking-wide">
            <span className="text-orange-500">Ślusarstwo</span> Kozlik
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            {(["about", "services", "clients", "contact"] as const).map((k) => (
              <a key={k} href={`#${k}`} className="hover:text-orange-400 transition-colors">
                {t.nav[k]}
              </a>
            ))}
          </div>
          <div className="flex gap-2">
            {(["pl", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs px-3 py-1 rounded font-semibold transition-colors ${lang === l ? "bg-orange-500 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center px-6"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(17,24,39,0.65) 0%, rgba(17,24,39,0.88) 100%), url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1600&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-3xl">
          <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-4">
            Ślusarstwo Kozlik
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            {t.hero.tagline}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            {t.hero.sub}
          </p>
          <a
            href="#services"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            {t.hero.cta}
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-[#1a2234]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-orange-500">{t.about.title}</span>
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-8 rounded" />
          <p className="text-slate-300 text-lg leading-relaxed">{t.about.text}</p>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.about.stats.map((s) => (
              <div key={s.label} className="bg-[#111827] rounded-xl p-8 border border-slate-800">
                <div className="text-4xl font-bold text-orange-500 mb-2">{s.num}</div>
                <div className="text-slate-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6 bg-[#111827]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              <span className="text-orange-500">{t.services.title}</span>
            </h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((s) => (
              <div
                key={s.title}
                className="bg-[#1a2234] border border-slate-800 rounded-xl p-8 hover:border-orange-500/50 transition-colors group"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="py-24 px-6 bg-[#1a2234]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              <span className="text-orange-500">{t.clients.title}</span>
            </h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.clients.items.map((c, i) => (
              <div
                key={i}
                className="bg-[#111827] border border-slate-800 rounded-xl p-6 flex items-start gap-4 hover:border-orange-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 font-bold shrink-0">
                  {i + 1}
                </div>
                <div>
                  <p className="text-white font-semibold">{c.name}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{c.location}</p>
                  <p className="text-slate-400 text-sm mt-1">{c.work}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-[#111827]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-orange-500">{t.contact.title}</span>
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto rounded mb-8" />
          <p className="text-slate-300 text-lg mb-10">{t.contact.desc}</p>
          <a
            href={`mailto:${t.contact.email}`}
            className="inline-flex items-center gap-3 bg-[#1a2234] border border-slate-700 hover:border-orange-500 text-white px-8 py-5 rounded-xl transition-colors text-xl font-semibold group"
          >
            <span className="text-orange-500 group-hover:scale-110 transition-transform">✉</span>
            {t.contact.email}
          </a>
          <p className="text-slate-500 text-sm mt-10">{t.contact.regions}</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0d1117] py-6 text-center text-slate-600 text-sm border-t border-slate-800">
        © {new Date().getFullYear()} {t.footer}
      </footer>
    </div>
  );
}
