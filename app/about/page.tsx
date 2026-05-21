import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";

// ── Sub-components ───────────────────────────────────────────────────────────

function HeroCard() {
  const conditions = [
    {
      name: "Type 2 Diabetes",
      dot: "var(--brand)",
      tags: [
        { label: "Diet guidance",   color: "#7C3AED" },
        { label: "Lifestyle tips",  color: "#10B981" },
        { label: "Exercise plans",  color: "#C93030" },
      ],
    },
    {
      name: "Hypertension",
      dot: "var(--teal-400)",
      tags: [
        { label: "Diet guidance",   color: "#7C3AED" },
        { label: "Lifestyle tips",  color: "#10B981" },
        { label: "Exercise plans",  color: "#C93030" },
      ],
    },
    {
      name: "Osteoarthritis",
      dot: "#A78BFA",
      tags: [
        { label: "Diet guidance",   color: "#7C3AED" },
        { label: "Lifestyle tips",  color: "#10B981" },
        { label: "Exercise plans",  color: "#C93030" },
      ],
    },
  ];

  return (
    <div className="dp-hero-card">
      <div className="dp-hero-card-label">Platform at a glance</div>

      <div className="dp-stat-row">
        {[
          { num: "3",    lbl: "African languages" },
          { num: "22M+", lbl: "potential speakers" },
          { num: "3",    lbl: "countries" },
          { num: "3",    lbl: "NCDs covered" },
        ].map((s) => (
          <div className="dp-stat" key={s.lbl}>
            <div className="dp-stat-num">{s.num}</div>
            <div className="dp-stat-lbl">{s.lbl}</div>
          </div>
        ))}
      </div>

      <div className="dp-conditions">
        {conditions.map((c) => (
          <div className="dp-condition" key={c.name}>
            <div className="dp-condition-header">
              <div className="dp-condition-dot" style={{ background: c.dot }} />
              <span className="dp-condition-name">{c.name}</span>
            </div>
            <div className="dp-condition-tags">
              {c.tags.map((t) => (
                <span
                  key={t.label}
                  className="dp-condition-tag"
                  style={{ color: t.color }}
                >
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="dp-pill">KheLobedu · Kinyarwanda · Kidaw&apos;ida</div>
    </div>
  );
}

function QuoteStrip() {
  return (
    <div className="dp-quote-strip">
      <div className="dp-quote-inner">
        <span className="dp-quote-mark">&ldquo;</span>
        <div>
          <p className="dp-quote-text">
            We even deal with foreign diseases because we no longer engage in farming
            activities where we can produce our food. We have lost our food system
            management processes.
          </p>
          <cite className="dp-quote-cite">
            <span className="dp-cite-line" />
            Community member, Mamaila Tribal Authority, South Africa · 2020
          </cite>
        </div>
      </div>
    </div>
  );
}

function ProblemSection() {
  return (
    <div className="dp-problem" id="section-problem">
      <div className="dp-problem-inner">
        <p className="dp-section-label">The problem</p>
        <h2 className="dp-section-title">
          A digital health revolution that leaves millions behind
        </h2>
        <div className="dp-problem-box">
          <p>
            The digital health revolution holds immense potential for Africa, but its
            impact is limited by the{" "}
            <strong style={{ color: "var(--text-dark)" }}>
              lack of health content in local languages
            </strong>
            . Existing platforms cater almost exclusively to globally dominant
            languages, leaving rural communities without access to symptom checkers,
            dietary guidance, or NCD management tools. This is compounded by the
            decline of indigenous food knowledge — nutritious traditional foods like
            morogo, sorghum, and Mopane worms are being replaced by processed
            alternatives, driving rising rates of non-communicable diseases. Without
            health information they can read and trust, in a language they speak,
            patients cannot make the dietary and lifestyle changes that would most
            improve their health.
          </p>
        </div>
      </div>
    </div>
  );
}

function StudySites() {
  const sites = [
    {
      flag: "🇿🇦",
      country: "South Africa",
      title: "Mopani District",
      subtitle: "Greater Letaba Municipality, Limpopo",
      headBg: "var(--neutral-800)",
      langColor: "var(--brand)",
      lang: "KheLobedu language · ~2 million speakers",
      desc: "Home to the Mamaila Tribal Authority community. NCDs are the leading cause of death in the 50+ age group, accounting for 64% of deaths in women. KheLobedu is not an official South African language, deepening health access inequity.",
    },
    {
      flag: "🇷🇼",
      country: "Rwanda",
      title: "National reach",
      subtitle: "Whole of Rwanda",
      headBg: "var(--teal-900)",
      langColor: "var(--teal-600)",
      lang: "Kinyarwanda language · 20+ million speakers",
      desc: "Kinyarwanda has an existing digital health data foundation which dp4health expands. The project produces NCD-focused health content and dietary guidance relevant to Rwanda's chronic disease burden.",
    },
    {
      flag: "🇰🇪",
      country: "Kenya",
      title: "Taita Hills",
      subtitle: "South East Kenya",
      headBg: "var(--saffron-700)",
      langColor: "var(--saffron-700)",
      lang: "Kidaw'ida language · ~500,000 speakers",
      desc: "Kidaw'ida is one of the most under-resourced languages in the project. Data collection focuses on building the first digital health language corpus for this community, alongside co-created NCD dietary content for Taita Hills communities.",
    },
  ];

  return (
    <div className="dp-sites" id="section-sites">
      <div className="dp-sites-inner">
        <p className="dp-section-label">Study sites</p>
        <h2
          className="dp-section-title"
          style={{ fontFamily: "var(--font-serif), Georgia, serif", marginBottom: "2.75rem" }}
        >
          Three communities, three countries
        </h2>
        <div className="dp-sites-grid">
          {sites.map((s) => (
            <div className="dp-site-card" key={s.country}>
              <div className="dp-site-card-head" style={{ background: s.headBg }}>
                <div className="dp-site-card-country">
                  {s.flag} {s.country}
                </div>
                <div className="dp-site-card-title">{s.title}</div>
                <div className="dp-site-card-sub">{s.subtitle}</div>
              </div>
              <div className="dp-site-card-body">
                <div className="dp-site-lang" style={{ color: s.langColor }}>
                  {s.lang}
                </div>
                <p className="dp-site-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApproachSection() {
  const steps = [
    {
      num: "01",
      numColor: "var(--saffron-600)",
      borderTop: "var(--brand)",
      iconBg: "var(--saffron-50)",
      title: "Data collection",
      desc: "Gathering existing health language data and engaging communities to create new data through translation, writing, and audio recording for KheLobedu, Kidaw'ida, and Kinyarwanda.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M6.25 8C6.25 4.82 8.82 2.25 12 2.25C15.18 2.25 17.75 4.82 17.75 8V11C17.75 14.18 15.18 16.75 12 16.75C8.82 16.75 6.25 14.18 6.25 11V8ZM12 3.75C9.65 3.75 7.75 5.65 7.75 8V11C7.75 13.35 9.65 15.25 12 15.25C14.09 15.25 15.83 13.74 16.18 11.75H13C12.59 11.75 12.25 11.41 12.25 11C12.25 10.59 12.59 10.25 13 10.25H16.25V8.75H13C12.59 8.75 12.25 8.41 12.25 8C12.25 7.59 12.59 7.25 13 7.25H16.18C15.83 5.26 14.09 3.75 12 3.75ZM4 9.25C4.41 9.25 4.75 9.59 4.75 10V11C4.75 15 7.996 18.25 12 18.25C16.004 18.25 19.25 15.004 19.25 11V10C19.25 9.59 19.59 9.25 20 9.25C20.41 9.25 20.75 9.59 20.75 10V11C20.75 15.58 17.23 19.34 12.75 19.72V22C12.75 22.41 12.41 22.75 12 22.75C11.59 22.75 11.25 22.41 11.25 22V19.72C6.77 19.34 3.25 15.58 3.25 11V10C3.25 9.59 3.59 9.25 4 9.25Z"
            fill="#993C1D"
          />
        </svg>
      ),
    },
    {
      num: "02",
      numColor: "var(--teal-700)",
      borderTop: "var(--teal-400)",
      iconBg: "var(--teal-50)",
      title: "Co-creation workshops",
      desc: "Digital design and co-creation workshops with local communities to ensure solutions are culturally appropriate, user-friendly, and responsive to specific health needs.",
      icon: (
        <svg height="24" width="24" viewBox="0 0 256 256" fill="#1A7A45">
          <path
            d="M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z"
            opacity="0.2"
          />
          <path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51A67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z" />
        </svg>
      ),
    },
    {
      num: "03",
      numColor: "var(--blue-600)",
      borderTop: "var(--blue-400)",
      iconBg: "var(--blue-50)",
      title: "NLP model development",
      desc: "Building on existing work for low-resource languages, customising NLP models for machine translation and dialogue systems for health information retrieval.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M21.5 12C21.5 13.38 20.38 14.5 19 14.5C17.62 14.5 16.5 13.38 16.5 12C16.5 10.62 17.62 9.5 19 9.5C20.38 9.5 21.5 10.62 21.5 12Z" stroke="#185FA5" strokeWidth="1.5"/>
          <path d="M12.5 11.5C12.5 12.33 11.83 13 11 13C10.17 13 9.5 12.33 9.5 11.5C9.5 10.67 10.17 10 11 10C11.83 10 12.5 10.67 12.5 11.5Z" stroke="#185FA5" strokeWidth="1.5"/>
          <path d="M6.5 7.5C6.5 8.6 5.6 9.5 4.5 9.5C3.4 9.5 2.5 8.6 2.5 7.5C2.5 6.4 3.4 5.5 4.5 5.5C5.6 5.5 6.5 6.4 6.5 7.5Z" stroke="#185FA5" strokeWidth="1.5"/>
          <path d="M10.5 19.5C10.5 20.6 9.6 21.5 8.5 21.5C7.4 21.5 6.5 20.6 6.5 19.5C6.5 18.4 7.4 17.5 8.5 17.5C9.6 17.5 10.5 18.4 10.5 19.5Z" stroke="#185FA5" strokeWidth="1.5"/>
          <path d="M13.5 5L17.5 10M14.5 15.5L10.5 18.5M8 17.5L5 9.5M12.5 11.5L16.5 11.84" stroke="#185FA5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: "04",
      numColor: "var(--saffron-700)",
      borderTop: "var(--saffron-400)",
      iconBg: "var(--saffron-50)",
      title: "Digital platform",
      desc: "Integrating NLP models into this digital health platform — web and mobile — to deliver language-accessible dietary and lifestyle guidance to patients and caregivers.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 9a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-10z"/>
          <path d="M18 8v-3a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h9"/>
          <path d="M16 9h2"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="dp-approach">
      <p className="dp-section-label">Our approach</p>
      <h2
        className="dp-section-title"
        style={{ fontFamily: "var(--font-serif), Georgia, serif", marginBottom: "2.75rem" }}
      >
        A phased, community-led methodology
      </h2>
      <div className="dp-approach-grid">
        {steps.map((s) => (
          <div
            className="dp-approach-card"
            key={s.num}
            style={{ borderTop: `3px solid ${s.borderTop}` }}
          >
            <div className="dp-approach-card-top">
              <div className="dp-approach-icon" style={{ background: s.iconBg }}>
                {s.icon}
              </div>
              <span className="dp-approach-num" style={{ color: s.numColor }}>
                {s.num}
              </span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="dp-approach-note">
        <strong style={{ color: "var(--text-dark)" }}>
          Built on existing foundations:
        </strong>{" "}
        dp4health builds on pioneering work by{" "}
        <a href="https://www.masakhane.io" style={{ color: "var(--brand)" }}>
          Masakhane
        </a>
        , the{" "}
        <a
          href="https://www.africanstorybook.org"
          style={{ color: "var(--brand)" }}
        >
          African Storybook Initiative
        </a>
        , and SAIDE — developed in collaboration with{" "}
        <strong>
          Tshimologong Digital Innovation Precinct (University of the Witwatersrand)
        </strong>
        , <strong>CMU-Africa</strong>, and <strong>USIU-Africa</strong>.
      </div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>

      {/* Hero */}
      <div className="dp-hero">
        <div className="dp-hero-inner">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div className="dp-hero-overline">NLP-Powered Digital Health for Africa</div>
            <h1>
              Bridging the language gap in{" "}
              <em>chronic disease care</em>
            </h1>
            <p className="dp-hero-sub">
              dp4health is a research and technology initiative developing digital
              health tools for communities speaking low-resource African languages —
              connecting local food wisdom with trusted medical knowledge for Type 2
              Diabetes, Hypertension, and Osteoarthritis.
            </p>
            <div className="dp-hero-btns">
              <Link href="/health-assistant" className="btn-primary">
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M13 8.5c0 2-2.5 4-5.5 4a6.6 6.6 0 0 1-2.8-.6L2 13l.8-2.4A4.8 4.8 0 0 1 2 8.5C2 6 4.5 4 7.5 4s5.5 2 5.5 4.5z"/>
                </svg>
                Try the health assistant
              </Link>
              <a href="#section-problem" className="btn-outline">
                Learn more
              </a>
            </div>
          </div>

          <div>
            <HeroCard />
          </div>
        </div>
      </div>

      <QuoteStrip />
      <ProblemSection />
      <StudySites />
      <ApproachSection />
      <SiteFooter />
    </>
  );
}
