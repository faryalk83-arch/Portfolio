import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const FK = {
  name: "Faryal Khan",
  initials: "FK",
  title: "Associate Chartered Certified Accountant",
  subtitle: "Finance Leader · ACCA · Pakistan · UAE · USA",
  email: "faryalk83@gmail.com",
  phone: "03367261119",
  location: "Lahore, Punjab, Pakistan",
  bio: "An accomplished ACCA professional with 8+ years driving financial management, internal controls, risk management, and IFRS-compliant reporting across international markets. Currently leading finance operations for the Dynamics segment spanning Pakistan, UAE and the USA at Confiz Limited.",
  stats: [
    { value: "8+", label: "Years" },
    { value: "3", label: "Countries" },
    { value: "₨B+", label: "Revenue Managed" },
    { value: "5", label: "Awards" },
  ],
  experience: [
    {
      id: "confiz-mgr",
      role: "Associate Manager, Accounts & Finance",
      company: "Confiz Limited",
      type: "Full-time",
      period: "Jan 2021 – Present",
      location: "Pakistan · UAE · USA",
      accent: "#D4AF37",
      highlights: [
        "Lead end-to-end finance for Dynamics segment across 3 countries",
        "Own month-end close with IFRS-compliant financials",
        "Deliver board-level reporting packs with performance insights",
        "Prepare quarterly forecasts and full-year outlooks",
        "Manage revenue, billing and receivables end-to-end",
        "Implemented centralized ERP contract repository",
        "Identify control gaps; implement/revise SOPs",
        "Coordinate internal & external audit deliverables",
      ],
    },
    {
      id: "sapphire-am",
      role: "Assistant Manager, Accounts",
      company: "Sapphire Fibres Limited",
      type: "Full-time",
      period: "Jul 2019 – Dec 2020",
      location: "Lahore, Pakistan",
      accent: "#4ECDC4",
      highlights: [
        "GL accountant for multiple group units",
        "Supported consolidated accounts and board presentations",
        "Owned fixed asset accounting for 4–5 units",
        "Finalized statutory accounts per SECP requirements",
        "Coordinated audit deliverables with internal/external auditors",
      ],
    },
    {
      id: "sapphire-exec",
      role: "Accounts Executive",
      company: "Sapphire Fibres Limited",
      type: "Full-time",
      period: "Sept 2015 – Jun 2019",
      location: "Lahore, Pakistan",
      accent: "#4ECDC4",
      highlights: [
        "Managed Accounts Payable for newly established unit",
        "Maintained fixed asset module for multiple units",
        "Supported construction-phase finance operations",
        "Processed export-related payments for three units",
        "Prepared weekly cash flow forecasts",
      ],
    },
    {
      id: "pel",
      role: "Accounts Officer",
      company: "Professional Employers Ltd",
      type: "Full-time",
      period: "Oct 2014 – Sept 2015",
      location: "Lahore, Pakistan",
      accent: "#A78BFA",
      highlights: [
        "Processed invoices and payment vouchers with full documentation",
        "Managed EOBI & SESSI statutory compliance filings",
        "Built cash budgets and supported cash flow planning",
        "Maintained clean ledgers with periodic CEO reports",
      ],
    },
  ],
  skills: [
    { group: "Reporting", items: ["IFRS & Statutory Reporting", "Month-End Close", "Management Reporting", "Board Packs", "Variance Analysis"] },
    { group: "Planning", items: ["Budgeting", "Forecasting", "Full-Year Outlooks", "Cash Flow Management", "Working Capital"] },
    { group: "Operations", items: ["Revenue Recognition", "Accounts Receivable", "Fixed Asset Accounting", "WHT Compliance", "Audit Coordination"] },
    { group: "Systems", items: ["Oracle ERP", "QuickBooks", "Business Central", "MS Excel Advanced", "ERP Integration"] },
    { group: "Leadership", items: ["Team Leadership", "Coaching & Development", "Cross-Border Mgmt", "Internal Controls", "SOP Design"] },
  ],
  awards: [
    { emoji: "🏆", title: "Ownership Award", org: "Confiz Limited", desc: "End-to-end ownership and consistently high-quality finance outputs across stakeholders." },
    { emoji: "⭐", title: "Value Addition Recognition", org: "Confiz Limited", desc: "Process improvements that strengthened internal controls, reporting quality and efficiency." },
    { emoji: "🥇", title: "Nationwide Distinction", org: "ACCA — Financial Management", desc: "Achieved nationwide distinction in ACCA Financial Management examination." },
    { emoji: "🎓", title: "Best Student Certificate", org: "ACCA — Business Analysis", desc: "Awarded Best Student Certificate in ACCA Business Analysis." },
    { emoji: "💼", title: "Performance Recognition", org: "Working Mother Award", desc: "Consistent high performance while balancing demanding professional and family responsibilities." },
  ],
  education: [
    { degree: "ACCA — Associate Chartered Certified Accountant", inst: "FCCA", year: "2013", icon: "🎓" },
    { degree: "Bachelor of Arts", inst: "Private", year: "2013", icon: "📚" },
    { degree: "Common Admission Test", inst: "SKANS", year: "2010", icon: "📝" },
    { degree: "FSC", inst: "Himayat-e-Islam", year: "2009", icon: "🏫" },
  ],
};

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useMouse() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  useEffect(() => {
    const h = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);
  return pos;
}

/* ─────────────────────────────────────────────
   SMALL COMPONENTS
───────────────────────────────────────────── */
function Reveal({ children, delay = 0, y = 32, className = "", style = {} }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : `translateY(${y}px)`,
      transition: `opacity 0.75s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.75s cubic-bezier(.22,1,.36,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

function SectionLabel({ num, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gold)", letterSpacing: "0.25em" }}>{num}</span>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, var(--gold), transparent)" }} />
      <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.2em", textTransform: "uppercase" }}>{text}</span>
    </div>
  );
}

function Heading({ children, size = "lg" }) {
  const s = { lg: "clamp(38px,6vw,68px)", md: "clamp(28px,4vw,48px)", sm: "clamp(22px,3vw,32px)" }[size];
  return (
    <h2 style={{ fontFamily: "var(--serif)", fontSize: s, fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.02em", color: "var(--fg)" }}>
      {children}
    </h2>
  );
}

/* ─────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────── */
function Counter({ value }) {
  const [ref, visible] = useScrollReveal(0.5);
  const num = parseInt(value.replace(/\D/g, ""));
  const suffix = value.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible || !num) return;
    let start = 0;
    const step = Math.ceil(num / 40);
    const t = setInterval(() => {
      start += step;
      if (start >= num) { setCount(num); clearInterval(t); }
      else setCount(start);
    }, 30);
    return () => clearInterval(t);
  }, [visible, num]);
  return <span ref={ref}>{num ? count + suffix : value}</span>;
}

/* ─────────────────────────────────────────────
   EXPERIENCE CARD
───────────────────────────────────────────── */
function ExpCard({ exp, index }) {
  const [open, setOpen] = useState(index === 0);
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : "translateY(24px)",
      transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
    }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          cursor: "pointer",
          border: `1px solid ${open ? exp.accent + "50" : "rgba(255,255,255,0.07)"}`,
          borderRadius: 12,
          background: open ? `linear-gradient(135deg, ${exp.accent}08 0%, transparent 60%)` : "rgba(255,255,255,0.018)",
          padding: "0",
          marginBottom: 12,
          transition: "all 0.4s cubic-bezier(.22,1,.36,1)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{ padding: "24px 28px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flex: 1, minWidth: 0 }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, background: exp.accent + "18", border: `1px solid ${exp.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: exp.accent }} />
            </div>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "clamp(16px,2.5vw,21px)", fontWeight: 600, color: "var(--fg)", lineHeight: 1.2, marginBottom: 5 }}>{exp.role}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 16px", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: exp.accent, fontWeight: 500 }}>{exp.company}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em" }}>{exp.location}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, flexShrink: 0 }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{exp.period}</span>
            <div style={{ width: 22, height: 22, borderRadius: "50%", border: `1px solid ${open ? exp.accent : "rgba(255,255,255,0.15)"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", transform: open ? "rotate(45deg)" : "none", color: open ? exp.accent : "var(--muted)", fontSize: 14, flexShrink: 0 }}>+</div>
          </div>
        </div>

        {/* Body */}
        <div style={{ maxHeight: open ? "600px" : 0, overflow: "hidden", transition: "max-height 0.5s cubic-bezier(.22,1,.36,1)" }}>
          <div style={{ padding: "0 28px 24px 28px", paddingLeft: 86 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "8px 20px" }}>
              {exp.highlights.map((h, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: exp.accent, flexShrink: 0, marginTop: 7 }} />
                  <p style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--muted2)", lineHeight: 1.65 }}>{h}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SKILL GROUP
───────────────────────────────────────────── */
function SkillGroup({ group, delay }) {
  return (
    <Reveal delay={delay}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--gold)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 24, height: 1, background: "var(--gold)" }} />
          {group.group}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {group.items.map((item, i) => (
            <span key={i} style={{
              fontFamily: "var(--sans)", fontSize: 12, color: "var(--muted2)",
              padding: "5px 12px", borderRadius: 4,
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.025)",
              transition: "all 0.25s",
              cursor: "default",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; e.currentTarget.style.background = "rgba(212,175,55,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "var(--muted2)"; e.currentTarget.style.background = "rgba(255,255,255,0.025)"; }}
            >{item}</span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────────────────────────────────────────
   MAIN PORTFOLIO
───────────────────────────────────────────── */
export default function Portfolio() {
  const mouse = useMouse();
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "awards", label: "Awards" },
    { id: "education", label: "Education" },
  ];

  // Scroll tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = navItems.map(n => n.id);
      const thresh = window.innerHeight * 0.4;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= thresh) { setActiveNav(ids[i]); return; }
      }
      setActiveNav("home");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles;

    const resize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };

    const init = () => {
      resize();
      particles = Array.from({ length: 55 }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * 0.4 + 0.1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212,175,55,${p.a})`;
        ctx.fill();
      });
      // Connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(212,175,55,${(1 - dist / 100) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      rafRef.current = requestAnimationFrame(draw);
    };

    init();
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); };
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ background: "var(--bg)", color: "var(--fg)", minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,300;0,400;0,600;0,700;1,300;1,600&family=Syne:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400&display=swap');

        :root {
          --bg: #080A0F;
          --bg2: #0D1018;
          --bg3: #111520;
          --fg: #EEE8DC;
          --muted: #6B7280;
          --muted2: #9CA3AF;
          --gold: #D4AF37;
          --gold2: #F0C040;
          --serif: 'Playfair Display', Georgia, serif;
          --sans: 'Syne', sans-serif;
          --mono: 'JetBrains Mono', monospace;
          --radius: 14px;
          --gutter: clamp(20px, 5vw, 80px);
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; font-size: 16px; }
        body { background: var(--bg); }
        ::selection { background: rgba(212,175,55,0.25); color: var(--fg); }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

        .cursor-glow {
          pointer-events: none; position: fixed; z-index: 9999;
          width: 320px; height: 320px; border-radius: 50%;
          background: radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%);
          transform: translate(-50%, -50%); transition: opacity 0.3s;
          mix-blend-mode: screen;
        }

        @keyframes heroIn { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
        @keyframes shimmer { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.3); } 50% { box-shadow: 0 0 0 12px rgba(212,175,55,0); } }

        .nav-link { position: relative; cursor: pointer; }
        .nav-link::after { content: ''; position: absolute; bottom: -3px; left: 0; right: 0; height: 1px; background: var(--gold); transform: scaleX(0); transition: transform 0.3s ease; transform-origin: left; }
        .nav-link.active::after, .nav-link:hover::after { transform: scaleX(1); }

        .hero-title-line { overflow: hidden; }
        .hero-title-word { display: inline-block; animation: heroIn 0.9s cubic-bezier(.22,1,.36,1) both; }

        .section-wrap { max-width: 1180px; margin: 0 auto; padding: 100px var(--gutter); }
        @media (max-width: 768px) { .section-wrap { padding: 72px var(--gutter); } }

        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
        @media (max-width: 900px) { .grid-2 { grid-template-columns: 1fr; gap: 36px; } }

        .award-card { transition: all 0.35s cubic-bezier(.22,1,.36,1); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; }
        .award-card:hover { border-color: rgba(212,175,55,0.4); background: rgba(212,175,55,0.04) !important; transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.1); }

        .edu-card { transition: all 0.3s ease; }
        .edu-card:hover { background: rgba(212,175,55,0.04) !important; border-color: rgba(212,175,55,0.3) !important; }

        @media (max-width: 600px) {
          .stats-row { grid-template-columns: 1fr 1fr !important; }
          .hero-cta-row { flex-direction: column; align-items: flex-start !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Custom cursor glow (desktop only) */}
      <div className="cursor-glow" style={{ left: mouse.x, top: mouse.y }} />

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
        padding: "0 var(--gutter)",
        background: scrolled ? "rgba(8,10,15,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
        transition: "all 0.4s ease",
        height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div onClick={() => scrollTo("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "linear-gradient(135deg, var(--gold), var(--gold2))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 14, fontWeight: 700, color: "#080A0F" }}>FK</div>
          <span style={{ fontFamily: "var(--sans)", fontSize: 14, fontWeight: 600, color: "var(--fg)", letterSpacing: "0.03em" }}>Faryal Khan</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
          {navItems.slice(1).map(n => (
            <span key={n.id} onClick={() => scrollTo(n.id)} className={`nav-link ${activeNav === n.id ? "active" : ""}`}
              style={{ fontFamily: "var(--sans)", fontSize: 13, color: activeNav === n.id ? "var(--gold)" : "var(--muted2)", fontWeight: 500, transition: "color 0.2s" }}>
              {n.label}
            </span>
          ))}
          <a href={`mailto:${FK.email}`} style={{ fontFamily: "var(--sans)", fontSize: 12, fontWeight: 600, padding: "8px 20px", borderRadius: 6, background: "var(--gold)", color: "#080A0F", letterSpacing: "0.04em", transition: "all 0.2s", display: "block" }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--gold2)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--gold)"; }}>
            Hire Me
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", flexDirection: "column", gap: 5, padding: 4 }} className="hamburger"
          aria-label="Menu">
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: 22, height: 1.5, background: "var(--fg)", borderRadius: 2, transition: "all 0.3s", transform: menuOpen && i === 0 ? "rotate(45deg) translate(5px,5px)" : menuOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none", opacity: menuOpen && i === 1 ? 0 : 1 }} />
          ))}
        </button>

        <style>{`
          @media (max-width: 768px) { .desktop-nav { display: none !important; } .hamburger { display: flex !important; } }
        `}</style>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 490, background: "rgba(8,10,15,0.97)", backdropFilter: "blur(20px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          {navItems.map((n, i) => (
            <span key={n.id} onClick={() => scrollTo(n.id)} style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 300, color: activeNav === n.id ? "var(--gold)" : "var(--fg)", cursor: "pointer", animation: `heroIn 0.4s ease ${i * 0.06}s both` }}>{n.label}</span>
          ))}
          <a href={`mailto:${FK.email}`} onClick={() => setMenuOpen(false)} style={{ marginTop: 12, fontFamily: "var(--sans)", fontSize: 14, fontWeight: 600, padding: "12px 36px", borderRadius: 8, background: "var(--gold)", color: "#080A0F", animation: `heroIn 0.4s ease 0.4s both` }}>Hire Me</a>
        </div>
      )}

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100svh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.7 }} />

        {/* Background glows */}
        <div style={{ position: "absolute", top: "20%", left: "60%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)", filter: "blur(40px)", animation: "floatY 8s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "10%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(78,205,196,0.05) 0%, transparent 70%)", filter: "blur(40px)", animation: "floatY 11s ease-in-out infinite reverse" }} />

        <div style={{ position: "relative", zIndex: 2, padding: "100px var(--gutter) 60px", maxWidth: 1180, margin: "0 auto", width: "100%" }}>
          <div style={{ marginBottom: 24, animation: "heroIn 0.6s ease 0.1s both", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, var(--gold), var(--gold2))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 13, fontWeight: 700, color: "#080A0F", animation: "pulse 2.5s infinite" }}>FK</div>
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gold)", letterSpacing: "0.3em" }}>ACCA · FINANCE LEADER · 8+ YEARS</span>
          </div>

          <div className="hero-title-line" style={{ marginBottom: 8 }}>
            <span className="hero-title-word" style={{ fontFamily: "var(--serif)", fontSize: "clamp(48px,9vw,110px)", fontWeight: 300, lineHeight: 1, color: "var(--fg)", animationDelay: "0.2s" }}>Faryal</span>
          </div>
          <div className="hero-title-line" style={{ marginBottom: 32 }}>
            <span className="hero-title-word" style={{ fontFamily: "var(--serif)", fontSize: "clamp(48px,9vw,110px)", fontWeight: 700, fontStyle: "italic", lineHeight: 1, background: "linear-gradient(135deg, var(--gold) 0%, var(--gold2) 50%, #E8C84A 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animationDelay: "0.35s" }}>Khan</span>
          </div>

          <p style={{ fontFamily: "var(--sans)", fontSize: "clamp(14px,1.8vw,17px)", color: "var(--muted2)", maxWidth: 520, lineHeight: 1.75, marginBottom: 40, animation: "heroIn 0.8s ease 0.6s both" }}>
            Associate Chartered Certified Accountant leading finance across <span style={{ color: "var(--fg)" }}>Pakistan, UAE & USA</span> — driving IFRS reporting, internal controls, and strategic forecasting.
          </p>

          <div className="hero-cta-row" style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", animation: "heroIn 0.8s ease 0.8s both" }}>
            <a href={`mailto:${FK.email}`} style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600, padding: "13px 28px", borderRadius: 8, background: "var(--gold)", color: "#080A0F", letterSpacing: "0.04em", transition: "all 0.25s", display: "inline-block" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(212,175,55,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              Get in Touch
            </a>
            <button onClick={() => scrollTo("experience")} style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 500, padding: "12px 28px", borderRadius: 8, background: "transparent", color: "var(--fg)", border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer", transition: "all 0.25s", letterSpacing: "0.03em" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.5)"; e.currentTarget.style.color = "var(--gold)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "var(--fg)"; }}>
              View Experience ↓
            </button>
          </div>

          {/* Stats row */}
          <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, marginTop: 80, animation: "heroIn 0.8s ease 1.0s both", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "hidden", background: "rgba(255,255,255,0.03)" }}>
            {FK.stats.map((s, i) => (
              <div key={i} style={{ padding: "24px 20px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>
                  <Counter value={s.value} />
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "heroIn 0.8s ease 1.2s both" }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, transparent, var(--gold))", animation: "shimmer 2s infinite" }} />
          <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--muted)", letterSpacing: "0.2em" }}>SCROLL</span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ background: "var(--bg2)" }}>
        <div className="section-wrap">
          <SectionLabel num="01" text="About Me" />
          <div className="grid-2" style={{ alignItems: "center" }}>
            <Reveal>
              <Heading>Finance <em style={{ fontStyle: "italic", fontWeight: 700, background: "linear-gradient(135deg,var(--gold),var(--gold2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Architect.</em><br />Strategic <em style={{ fontStyle: "italic" }}>Partner.</em></Heading>
              <div style={{ width: 60, height: 2, background: "linear-gradient(90deg,var(--gold),transparent)", marginTop: 24, marginBottom: 24 }} />
              <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--muted2)", lineHeight: 1.85 }}>{FK.bio}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { icon: "📊", label: "IFRS Reporting", desc: "Full IFRS-compliant financials and board-level packs" },
                  { icon: "🌍", label: "Multi-Country", desc: "Operations across Pakistan, UAE & USA" },
                  { icon: "🛡️", label: "Internal Controls", desc: "SOPs, risk identification and process improvement" },
                  { icon: "📈", label: "Forecasting", desc: "Quarterly forecasts and full-year strategic outlooks" },
                ].map((item, i) => (
                  <div key={i} style={{ padding: "22px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)", transition: "all 0.3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)"; e.currentTarget.style.background = "rgba(212,175,55,0.03)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "none"; }}>
                    <div style={{ fontSize: 22, marginBottom: 10 }}>{item.icon}</div>
                    <div style={{ fontFamily: "var(--sans)", fontSize: 13, fontWeight: 600, color: "var(--fg)", marginBottom: 6 }}>{item.label}</div>
                    <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ background: "var(--bg)" }}>
        <div className="section-wrap">
          <SectionLabel num="02" text="Experience" />
          <Reveal style={{ marginBottom: 48 }}>
            <Heading>Career <em style={{ fontStyle: "italic" }}>Journey</em></Heading>
          </Reveal>
          <div>
            {FK.experience.map((exp, i) => (
              <ExpCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ background: "var(--bg2)" }}>
        <div className="section-wrap">
          <SectionLabel num="03" text="Skills & Expertise" />
          <Reveal style={{ marginBottom: 56 }}>
            <Heading>Areas of <em style={{ fontStyle: "italic" }}>Mastery</em></Heading>
          </Reveal>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "0 48px" }}>
            {FK.skills.map((g, i) => (
              <SkillGroup key={g.group} group={g} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section id="awards" style={{ background: "var(--bg)" }}>
        <div className="section-wrap">
          <SectionLabel num="04" text="Honours & Awards" />
          <Reveal style={{ marginBottom: 56 }}>
            <Heading>Recognition & <em style={{ fontStyle: "italic" }}>Achievements</em></Heading>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {FK.awards.map((a, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="award-card" style={{ padding: "28px", background: "rgba(255,255,255,0.015)", height: "100%" }}>
                  <div style={{ fontSize: 28, marginBottom: 16 }}>{a.emoji}</div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 18, fontWeight: 600, color: "var(--fg)", marginBottom: 6, lineHeight: 1.3 }}>{a.title}</h3>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 14 }}>{a.org}</div>
                  <p style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{a.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={{ background: "var(--bg2)" }}>
        <div className="section-wrap">
          <SectionLabel num="05" text="Education" />
          <Reveal style={{ marginBottom: 56 }}>
            <Heading>Academic <em style={{ fontStyle: "italic" }}>Foundation</em></Heading>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {FK.education.map((e, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="edu-card" style={{ padding: "28px 24px", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, background: "rgba(255,255,255,0.02)" }}>
                  <div style={{ fontSize: 24, marginBottom: 14 }}>{e.icon}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 700, color: "var(--gold)", lineHeight: 1, marginBottom: 14 }}>{e.year}</div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 16, fontWeight: 600, color: "var(--fg)", lineHeight: 1.4, marginBottom: 8 }}>{e.degree}</h3>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.12em" }}>{e.inst}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT STRIP ── */}
      <section style={{ background: "var(--bg3)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "80px var(--gutter)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 32 }}>
          <Reveal>
            <Heading size="md">Ready to collaborate?<br /><em style={{ fontStyle: "italic", background: "linear-gradient(135deg,var(--gold),var(--gold2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Let's talk.</em></Heading>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "✉", label: FK.email, href: `mailto:${FK.email}` },
                { icon: "📞", label: FK.phone, href: `tel:${FK.phone}` },
                { icon: "📍", label: FK.location, href: "#" },
              ].map((c, i) => (
                <a key={i} href={c.href} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "var(--sans)", fontSize: 14, color: "var(--muted2)", transition: "color 0.2s", textDecoration: "none" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "var(--gold)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--muted2)"; }}>
                  <span style={{ fontSize: 16 }}>{c.icon}</span>
                  {c.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px var(--gutter)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, maxWidth: "100%", background: "var(--bg)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "linear-gradient(135deg,var(--gold),var(--gold2))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 11, fontWeight: 700, color: "#080A0F" }}>FK</div>
          <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--muted2)" }}>Faryal Khan · ACCA</span>
        </div>
        <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--muted)", letterSpacing: "0.12em" }}>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </footer>
    </div>
  );
}
