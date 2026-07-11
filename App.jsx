import React, { useState, useEffect, useRef, useCallback } from "react";

/* ============================================================
   COPY
   ============================================================ */
const COPY = {
  en: {
    badge: "Open to Junior Data Analyst roles",
    nav: ["Profile", "Skills", "Projects", "Changelog", "Contact"],
    heroLine1: "I build precision —",
    heroLine2Grad: "now with data.",
    heroSub:
      "Aircraft structural technician turned data analyst in training. Same obsession with accuracy, applied to a new material: information.",
    ctaPrimary: "View projects",
    ctaSecondary: "Get in touch",
    chips: ["Python", "Pandas / NumPy", "Excel", "SQL", "Power BI"],
    localTime: "Local time",
    onlineLabel: "Online now",
    awayLabel: "Away",

    profileEyebrow: "01 · PROFILE",
    profileTitle: "About",
    profileBody:
      "I spent years fitting aircraft components to tolerances measured in tenths of a millimetre at Airbus Atlantic Maroc. I'm now moving that precision into data — learning Python, SQL, and BI tools to turn raw numbers into decisions that hold up.",
    statCards: [
      { label: "Based in", value: "Casablanca-Settat, Morocco" },
      { label: "Background", value: "Aircraft structural assembly" },
      { label: "Education", value: "Licence Pro (MMGSI), ENSEM Casablanca" },
      { label: "Currently learning", value: "SQL & Power BI / Tableau" },
    ],

    skillsEyebrow: "02 · SKILLS",
    skillsTitle: "What I bring",
    legacyLabel: "Engineering foundation",
    currentLabel: "Data toolchain",
    legacySkills: [
      { name: "Structural Assembly", level: 95 },
      { name: "Blueprint Reading", level: 95 },
      { name: "Precision Fitting", level: 90 },
      { name: "Electromechanical Systems", level: 80 },
      { name: "Hydraulic Systems", level: 75 },
    ],
    currentSkills: [
      { name: "Excel (Advanced)", level: 85 },
      { name: "Python — Pandas, NumPy", level: 55 },
      { name: "SQL", level: 35, note: "in progress" },
      { name: "Power BI / Tableau", level: 15, note: "planned" },
    ],

    projectsEyebrow: "03 · PROJECTS",
    projectsTitle: "Selected work",
    projectsSub: "New case studies ship as they're finished — this space fills in over the coming months.",
    projects: [
      { tag: "Coming soon", title: "Data cleaning & EDA project", desc: "Exploratory analysis on a real-world dataset." },
      { tag: "Coming soon", title: "Power BI dashboard", desc: "Interactive dashboard build, end to end." },
      { tag: "Coming soon", title: "SQL portfolio piece", desc: "Query work demonstrating real analysis." },
    ],

    changelogEyebrow: "04 · CHANGELOG",
    changelogTitle: "Career, shipped in versions",
    changelog: [
      { v: "v1.0", tag: "released", title: "Electromechanics Diploma", desc: "ISTA Lissasfa" },
      { v: "v2.0", tag: "released", title: "Licence Professionnelle — MMGSI", desc: "ENSEM Casablanca" },
      { v: "v3.0", tag: "released", title: "Aircraft Structural Assembly", desc: "Airbus Atlantic Maroc" },
      { v: "v4.0", tag: "shipping", title: "Data Analyst Transition", desc: "Python · SQL · Power BI — in progress" },
    ],

    contactEyebrow: "05 · CONTACT",
    contactTitle: "Let's talk",
    contactSub: "Open to junior data analyst roles and freelance Excel / data work.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Send message",
    emailLabel: "Email",
    emailVal: "your.email@example.com",
    phoneLabel: "Phone",
    phoneVal: "+212 6 00 00 00 00",
    locationLabel: "Location",
    locationVal: "Casablanca-Settat, Morocco",
    footer: "© 2026 Youssef Chagdal. Built with care, one section at a time.",
    footerHint: "Press",

    cmdPlaceholder: "Type a command or search...",
    cmdEmpty: "No matches.",
    cmdGoTo: "Go to",
    cmdToggleTheme: "Toggle theme",
    cmdToggleLang: "Switch to French",
    cmdCopyEmail: "Copy email address",
    cmdBackTop: "Back to top",
    toastCopied: "Email copied to clipboard",
  },

  fr: {
    badge: "Ouvert aux postes de Data Analyst junior",
    nav: ["Profil", "Compétences", "Projets", "Changelog", "Contact"],
    heroLine1: "Je construis avec précision —",
    heroLine2Grad: "maintenant avec la data.",
    heroSub:
      "Technicien en structure aéronautique devenu data analyst en formation. La même obsession de la précision, appliquée à une nouvelle matière : l'information.",
    ctaPrimary: "Voir les projets",
    ctaSecondary: "Me contacter",
    chips: ["Python", "Pandas / NumPy", "Excel", "SQL", "Power BI"],
    localTime: "Heure locale",
    onlineLabel: "En ligne",
    awayLabel: "Absent",

    profileEyebrow: "01 · PROFIL",
    profileTitle: "À propos",
    profileBody:
      "J'ai passé des années à ajuster des composants aéronautiques à des tolérances de l'ordre du dixième de millimètre chez Airbus Atlantic Maroc. J'applique aujourd'hui cette même précision à la data — en apprenant Python, SQL et les outils BI pour transformer des chiffres bruts en décisions solides.",
    statCards: [
      { label: "Basé à", value: "Casablanca-Settat, Maroc" },
      { label: "Parcours", value: "Assemblage structural aéronef" },
      { label: "Formation", value: "Licence Pro (MMGSI), ENSEM Casablanca" },
      { label: "En cours d'apprentissage", value: "SQL & Power BI / Tableau" },
    ],

    skillsEyebrow: "02 · COMPÉTENCES",
    skillsTitle: "Ce que j'apporte",
    legacyLabel: "Socle technique",
    currentLabel: "Outils data",
    legacySkills: [
      { name: "Assemblage structural", level: 95 },
      { name: "Lecture de plans", level: 95 },
      { name: "Ajustage de précision", level: 90 },
      { name: "Systèmes électromécaniques", level: 80 },
      { name: "Systèmes hydrauliques", level: 75 },
    ],
    currentSkills: [
      { name: "Excel (avancé)", level: 85 },
      { name: "Python — Pandas, NumPy", level: 55 },
      { name: "SQL", level: 35, note: "en cours" },
      { name: "Power BI / Tableau", level: 15, note: "prévu" },
    ],

    projectsEyebrow: "03 · PROJETS",
    projectsTitle: "Travaux sélectionnés",
    projectsSub: "De nouvelles études de cas seront publiées au fil de leur avancement.",
    projects: [
      { tag: "Bientôt disponible", title: "Projet de nettoyage & analyse exploratoire", desc: "Analyse exploratoire sur un jeu de données réel." },
      { tag: "Bientôt disponible", title: "Tableau de bord Power BI", desc: "Dashboard interactif, de bout en bout." },
      { tag: "Bientôt disponible", title: "Portfolio de requêtes SQL", desc: "Travail de requêtage démontrant une analyse réelle." },
    ],

    changelogEyebrow: "04 · CHANGELOG",
    changelogTitle: "Une carrière, publiée en versions",
    changelog: [
      { v: "v1.0", tag: "publié", title: "Diplôme d'Électromécanique", desc: "ISTA Lissasfa" },
      { v: "v2.0", tag: "publié", title: "Licence Professionnelle — MMGSI", desc: "ENSEM Casablanca" },
      { v: "v3.0", tag: "publié", title: "Assemblage structural aéronef", desc: "Airbus Atlantic Maroc" },
      { v: "v4.0", tag: "en cours", title: "Transition Data Analyst", desc: "Python · SQL · Power BI — en cours" },
    ],

    contactEyebrow: "05 · CONTACT",
    contactTitle: "Discutons",
    contactSub: "Ouvert aux postes de data analyst junior et aux missions freelance Excel / data.",
    formName: "Nom",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Envoyer",
    emailLabel: "Email",
    emailVal: "votre.email@example.com",
    phoneLabel: "Téléphone",
    phoneVal: "+212 6 00 00 00 00",
    locationLabel: "Lieu",
    locationVal: "Casablanca-Settat, Maroc",
    footer: "© 2026 Youssef Chagdal. Construit avec soin, section par section.",
    footerHint: "Appuyez sur",

    cmdPlaceholder: "Tapez une commande ou une recherche...",
    cmdEmpty: "Aucun résultat.",
    cmdGoTo: "Aller à",
    cmdToggleTheme: "Changer de thème",
    cmdToggleLang: "Passer en anglais",
    cmdCopyEmail: "Copier l'adresse email",
    cmdBackTop: "Retour en haut",
    toastCopied: "Email copié",
  },
};

/* ============================================================
   THEME
   ============================================================ */
const THEMES = {
  dark: {
    bg: "#0A0C10",
    bgSoft: "#0F1218",
    surface: "rgba(255,255,255,0.045)",
    surfaceHover: "rgba(255,255,255,0.08)",
    border: "rgba(255,255,255,0.09)",
    text: "#EDEFF3",
    textDim: "#8B93A3",
    grad1: "#5B8CFF",
    grad2: "#39D2C0",
    accent: "#5B8CFF",
    accent2: "#39D2C0",
    navBg: "rgba(10,12,16,0.7)",
  },
  light: {
    bg: "#F6F7FA",
    bgSoft: "#EFF1F6",
    surface: "rgba(10,12,16,0.035)",
    surfaceHover: "rgba(10,12,16,0.06)",
    border: "rgba(10,12,16,0.09)",
    text: "#12141A",
    textDim: "#5B6270",
    grad1: "#3D6BE0",
    grad2: "#12A091",
    accent: "#3D6BE0",
    accent2: "#12A091",
    navBg: "rgba(246,247,250,0.75)",
  },
};

/* ============================================================
   ONLINE STATUS WINDOW — edit these two numbers to match your
   real working hours (24h format, Africa/Casablanca time).
   This is a free, no-backend "online" indicator: it just checks
   the current local time against a schedule you set. It is not
   a live presence signal (that would need a small backend like
   Firebase's free tier to know if you're actually at your device).
   ============================================================ */
const ONLINE_HOUR_START = 9;
const ONLINE_HOUR_END = 23;

/* ============================================================
   MEDIA QUERY HOOKS
   ============================================================ */
function useMediaFlag(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener ? mq.addEventListener("change", handler) : mq.addListener(handler);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", handler) : mq.removeListener(handler));
  }, [query]);
  return matches;
}

/* ============================================================
   REVEAL
   ============================================================ */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.7s cubic-bezier(.2,.8,.2,1) ${delay}ms, transform 0.7s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ============================================================
   SPOTLIGHT CARD
   ============================================================ */
function SpotCard({ t, children, style = {}, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={"pf-spot " + className}
      data-cursor="1"
      style={{
        position: "relative",
        background: t.surface,
        border: `1px solid ${t.border}`,
        borderRadius: "20px",
        padding: "28px",
        overflow: "hidden",
        ...style,
      }}
    >
      <div className="pf-spot-glow" style={{ background: `radial-gradient(320px circle at var(--mx,50%) var(--my,50%), ${t.accent}22, transparent 70%)` }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

function Eyebrow({ children, t }) {
  return (
    <div style={{ display: "inline-block", fontFamily: "'JetBrains Mono', monospace", fontSize: "11.5px", letterSpacing: "0.14em", color: t.accent2, marginBottom: "14px", fontWeight: 500 }}>
      {children}
    </div>
  );
}

function SectionTitle({ children, t }) {
  return (
    <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "clamp(30px, 4.2vw, 44px)", letterSpacing: "-0.02em", color: t.text, margin: "0 0 34px 0", lineHeight: 1.1 }}>
      {children}
    </h2>
  );
}

/* ============================================================
   PROGRESS BAR with count-up
   ============================================================ */
function Bar({ name, level, note, t }) {
  const [ref, visible] = useReveal(0.4);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let raf;
    const start = performance.now();
    const dur = 1000;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setCount(Math.round(level * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, level]);
  return (
    <div ref={ref} style={{ marginBottom: "16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "7px" }}>
        <span style={{ fontSize: "13.5px", color: t.text, fontWeight: 500 }}>{name}</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11.5px", color: t.textDim }}>
          {note ? note.toUpperCase() : `${count}%`}
        </span>
      </div>
      <div style={{ height: "6px", borderRadius: "6px", background: t.border, overflow: "hidden" }}>
        <div style={{ height: "100%", width: visible ? `${level}%` : "0%", borderRadius: "6px", background: `linear-gradient(90deg, ${t.grad1}, ${t.grad2})`, transition: "width 1.1s cubic-bezier(.2,.8,.2,1)" }} />
      </div>
    </div>
  );
}

/* ============================================================
   PARTICLE NETWORK — hero backdrop, structure -> data motif
   ============================================================ */
function NetworkCanvas({ t, reduceMotion }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w, h, particles, raf, running = true;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const COUNT = 42;
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));

    const [r1, g1, b1] = hexToRgb(t.grad1);
    const [r2, g2, b2] = hexToRgb(t.grad2);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const threshold = Math.min(140, w / 5);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < threshold) {
            const op = (1 - dist / threshold) * 0.18;
            const mixT = i / particles.length;
            const rr = Math.round(r1 + (r2 - r1) * mixT);
            const gg = Math.round(g1 + (g2 - g1) * mixT);
            const bb = Math.round(b1 + (b2 - b1) * mixT);
            ctx.strokeStyle = `rgba(${rr},${gg},${bb},${op})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const mixT = i / particles.length;
        const rr = Math.round(r1 + (r2 - r1) * mixT);
        const gg = Math.round(g1 + (g2 - g1) * mixT);
        const bb = Math.round(b1 + (b2 - b1) * mixT);
        ctx.fillStyle = `rgba(${rr},${gg},${bb},0.55)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (running && !reduceMotion) raf = requestAnimationFrame(draw);
    };
    draw();

    const onVis = () => {
      running = document.visibilityState === "visible";
      if (running && !reduceMotion) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [t, reduceMotion]);

  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}

function hexToRgb(hex) {
  const m = hex.replace("#", "");
  const bigint = parseInt(m, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
function CustomCursor({ t, enabled }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let raf;
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX - 3}px, ${e.clientY - 3}px)`;
    };
    const onOver = (e) => {
      setHovering(!!e.target.closest("a, button, input, textarea, [data-cursor]"));
    };
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (ringRef.current) ringRef.current.style.transform = `translate(${ring.current.x - 16}px, ${ring.current.y - 16}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, width: "6px", height: "6px", borderRadius: "50%", background: t.accent2, zIndex: 9999, pointerEvents: "none", willChange: "transform" }} />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          border: `1.4px solid ${t.accent}`,
          opacity: 0.55,
          zIndex: 9998,
          pointerEvents: "none",
          willChange: "transform",
          transition: "width 0.25s ease, height 0.25s ease, opacity 0.25s ease, margin 0.25s ease",
          ...(hovering ? { width: "52px", height: "52px", opacity: 0.9 } : {}),
        }}
      />
    </>
  );
}

/* ============================================================
   TOAST
   ============================================================ */
function Toast({ t, message, show }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "26px",
        left: "50%",
        transform: `translateX(-50%) translateY(${show ? "0" : "16px"})`,
        opacity: show ? 1 : 0,
        transition: "opacity 0.3s ease, transform 0.3s ease",
        background: t.surfaceHover,
        border: `1px solid ${t.border}`,
        backdropFilter: "blur(10px)",
        color: t.text,
        fontSize: "13px",
        fontFamily: "'Inter', sans-serif",
        padding: "10px 18px",
        borderRadius: "999px",
        zIndex: 200,
        pointerEvents: "none",
      }}
    >
      {message}
    </div>
  );
}

/* ============================================================
   COMMAND PALETTE
   ============================================================ */
function CommandPalette({ t, c, open, onClose, actions }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(3px)", zIndex: 150, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "14vh" }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: "min(560px, 90vw)", background: t.bgSoft, border: `1px solid ${t.border}`, borderRadius: "16px", overflow: "hidden", boxShadow: "0 30px 80px -20px rgba(0,0,0,0.5)" }}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={c.cmdPlaceholder}
          style={{ border: "none", borderBottom: `1px solid ${t.border}`, borderRadius: 0, background: "transparent", fontSize: "15px", padding: "16px 18px" }}
        />
        <div style={{ maxHeight: "320px", overflowY: "auto", padding: "8px" }}>
          {filtered.length === 0 && <div style={{ padding: "16px", color: t.textDim, fontSize: "13.5px" }}>{c.cmdEmpty}</div>}
          {filtered.map((a, i) => (
            <div
              key={i}
              onClick={() => {
                a.run();
                onClose();
              }}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", borderRadius: "10px", cursor: "pointer", fontSize: "14px", color: t.text }}
              onMouseEnter={(e) => (e.currentTarget.style.background = t.surfaceHover)}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <span>{a.label}</span>
              {a.hint && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: t.textDim }}>{a.hint}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN
   ============================================================ */
export default function Portfolio() {
  const [themeKey, setThemeKey] = useState("dark");
  const [langKey, setLangKey] = useState("en");
  const t = THEMES[themeKey];
  const c = COPY[langKey];
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [now, setNow] = useState(new Date());

  const reduceMotion = useMediaFlag("(prefers-reduced-motion: reduce)");
  const isCoarsePointer = useMediaFlag("(pointer: coarse)");
  const cursorEnabled = !reduceMotion && !isCoarsePointer;

  const navIds = ["profile", "skills", "projects", "changelog", "contact"];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = navIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setActiveSection(id), { threshold: 0.35 });
      io.observe(el);
      return io;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2200);
  };

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [reduceMotion]);

  const localTimeStr = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(now);
  const casaHour = parseInt(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "Africa/Casablanca" }).format(now), 10);
  const isOnline = casaHour >= ONLINE_HOUR_START && casaHour < ONLINE_HOUR_END;

  const paletteActions = [
    ...navIds.map((id, i) => ({ label: `${c.cmdGoTo} ${c.nav[i]}`, run: () => scrollTo(id) })),
    { label: c.cmdBackTop, run: () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }) },
    { label: c.cmdToggleTheme, hint: themeKey === "dark" ? "☀" : "☾", run: () => setThemeKey((k) => (k === "dark" ? "light" : "dark")) },
    { label: c.cmdToggleLang, hint: langKey === "en" ? "FR" : "EN", run: () => setLangKey((k) => (k === "en" ? "fr" : "en")) },
    { label: c.cmdCopyEmail, run: () => { navigator.clipboard && navigator.clipboard.writeText(c.emailVal); showToast(c.toastCopied); } },
  ];

  const heroWords1 = c.heroLine1.split(" ");
  const heroWords2 = c.heroLine2Grad.split(" ");

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: t.bg,
        color: t.text,
        minHeight: "100vh",
        transition: "background 0.4s ease, color 0.4s ease",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ${cursorEnabled ? ".pf-root, .pf-root * { cursor: none !important; }" : ""}
        .pf-spot { transition: border-color 0.3s ease, transform 0.3s ease; }
        .pf-spot:hover { border-color: ${t.accent}55; transform: translateY(-3px); }
        .pf-spot-glow { position: absolute; inset: 0; opacity: 0; transition: opacity 0.3s ease; pointer-events: none; }
        .pf-spot:hover .pf-spot-glow { opacity: 1; }
        .pf-navlink { cursor: pointer; background: none; border: none; font-family: 'Inter', sans-serif; font-size: 13.5px; font-weight: 500; padding: 6px 2px; transition: color 0.2s ease; position: relative; }
        .pf-navlink::after { content: ""; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: linear-gradient(90deg, ${t.grad1}, ${t.grad2}); transform: scaleX(0); transform-origin: left; transition: transform 0.25s ease; }
        .pf-navlink.active::after { transform: scaleX(1); }
        .pf-pill { display: inline-flex; align-items: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.04em; padding: 7px 13px; border-radius: 999px; border: 1px solid ${t.border}; color: ${t.textDim}; background: ${t.surface}; }
        .pf-btn-primary { cursor: pointer; border: none; border-radius: 12px; padding: 13px 24px; font-family: 'Inter', sans-serif; font-weight: 600; font-size: 14px; background: linear-gradient(90deg, ${t.grad1}, ${t.grad2}); color: #08090C; transition: transform 0.2s ease, box-shadow 0.25s ease; }
        .pf-btn-primary:hover { box-shadow: 0 10px 30px -8px ${t.accent}66; }
        .pf-btn-secondary { cursor: pointer; border-radius: 12px; padding: 13px 24px; font-family: 'Inter', sans-serif; font-weight: 600; font-size: 14px; background: transparent; border: 1px solid ${t.border}; color: ${t.text}; transition: background 0.2s ease, transform 0.2s ease; }
        .pf-btn-secondary:hover { background: ${t.surfaceHover}; }
        .pf-icon-btn { cursor: pointer; border-radius: 10px; padding: 8px 12px; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; letter-spacing: 0.05em; background: ${t.surface}; border: 1px solid ${t.border}; color: ${t.text}; transition: background 0.2s ease; }
        .pf-icon-btn:hover { background: ${t.surfaceHover}; }
        input, textarea { font-family: 'Inter', sans-serif; background: ${t.bgSoft}; border: 1px solid ${t.border}; border-radius: 10px; color: ${t.text}; padding: 12px 14px; width: 100%; font-size: 14px; }
        input:focus, textarea:focus { outline: none; border-color: ${t.accent}; }
        input::placeholder, textarea::placeholder { color: ${t.textDim}; }
        .pf-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .pf-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .pf-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .pf-chips { display: flex; flex-wrap: wrap; gap: 10px; }
        .pf-grain { position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.035; mix-blend-mode: overlay; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
        @media (max-width: 760px) {
          .pf-grid2, .pf-grid3, .pf-stats { grid-template-columns: 1fr; }
          .pf-navlinks { display: none !important; }
          .pf-clock { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; animation: none !important; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      <div className="pf-grain" />

      {/* SCROLL PROGRESS */}
      <div style={{ position: "fixed", top: 0, left: 0, height: "2.5px", width: `${progress * 100}%`, background: `linear-gradient(90deg, ${t.grad1}, ${t.grad2})`, zIndex: 100, transition: "width 0.1s linear" }} />

      <CustomCursor t={t} enabled={cursorEnabled} />
      <CommandPalette t={t} c={c} open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={paletteActions} />
      <Toast t={t} message={toast.message} show={toast.show} />

      <div className="pf-root">
        {/* NAV */}
        <div style={{ position: "sticky", top: 0, zIndex: 30, background: scrolled ? t.navBg : "transparent", borderBottom: scrolled ? `1px solid ${t.border}` : "1px solid transparent", backdropFilter: scrolled ? "blur(14px)" : "none", transition: "background 0.3s ease, border 0.3s ease" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
            <div
              data-cursor="1"
              style={{ width: "34px", height: "34px", borderRadius: "10px", background: `linear-gradient(135deg, ${t.grad1}, ${t.grad2})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "13px", color: "#08090C", cursor: "pointer", flexShrink: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
            >
              YC
            </div>
            <div className="pf-navlinks" style={{ display: "flex", gap: "26px" }}>
              {c.nav.map((label, i) => (
                <button key={i} className={"pf-navlink" + (activeSection === navIds[i] ? " active" : "")} style={{ color: activeSection === navIds[i] ? t.text : t.textDim }} onClick={() => scrollTo(navIds[i])}>
                  {label}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <div className="pf-clock pf-pill" title={c.localTime}>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: isOnline ? "#3ECF6E" : t.textDim,
                    display: "inline-block",
                    boxShadow: isOnline ? "0 0 0 3px #3ECF6E22" : "none",
                  }}
                />
                {isOnline ? c.onlineLabel : c.awayLabel} · {localTimeStr}
              </div>
              <button className="pf-icon-btn" onClick={() => setPaletteOpen(true)}>⌘K</button>
              <button className="pf-icon-btn" onClick={() => setLangKey(langKey === "en" ? "fr" : "en")}>{langKey === "en" ? "FR" : "EN"}</button>
              <button className="pf-icon-btn" onClick={() => setThemeKey(themeKey === "dark" ? "light" : "dark")}>{themeKey === "dark" ? "☀" : "☾"}</button>
            </div>
          </div>
        </div>

        {/* HERO */}
        <section style={{ position: "relative", maxWidth: "1120px", margin: "0 auto", padding: "80px 24px 60px", minHeight: "440px" }}>
          <NetworkCanvas t={t} reduceMotion={reduceMotion} />
          <div style={{ position: "relative", zIndex: 1, maxWidth: "720px" }}>
            <Reveal>
              <div className="pf-pill" style={{ marginBottom: "26px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: t.accent2, display: "inline-block" }} />
                {c.badge}
              </div>
            </Reveal>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: "clamp(38px, 6vw, 60px)", lineHeight: 1.08, letterSpacing: "-0.02em", margin: 0, color: t.text }}>
              <div>
                {heroWords1.map((w, i) => (
                  <Reveal key={i} delay={60 + i * 45} style={{ display: "inline-block", marginRight: "0.28em" }}>
                    <span>{w}</span>
                  </Reveal>
                ))}
              </div>
              <div>
                {heroWords2.map((w, i) => (
                  <Reveal key={i} delay={60 + (heroWords1.length + i) * 45} style={{ display: "inline-block", marginRight: "0.28em" }}>
                    <span
                      style={{
                        background: `linear-gradient(90deg, ${t.grad1}, ${t.grad2})`,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {w}
                    </span>
                  </Reveal>
                ))}
              </div>
            </h1>
            <Reveal delay={260}>
              <p style={{ fontSize: "16.5px", lineHeight: 1.65, color: t.textDim, marginTop: "22px", maxWidth: "560px" }}>{c.heroSub}</p>
            </Reveal>
            <Reveal delay={340}>
              <div style={{ display: "flex", gap: "14px", marginTop: "32px", flexWrap: "wrap" }}>
                <MagneticButton className="pf-btn-primary" onClick={() => scrollTo("projects")}>{c.ctaPrimary}</MagneticButton>
                <MagneticButton className="pf-btn-secondary" onClick={() => scrollTo("contact")}>{c.ctaSecondary}</MagneticButton>
              </div>
            </Reveal>
            <Reveal delay={420}>
              <div className="pf-chips" style={{ marginTop: "38px" }}>
                {c.chips.map((chip, i) => <span key={i} className="pf-pill">{chip}</span>)}
              </div>
            </Reveal>
          </div>
        </section>

        {/* PROFILE */}
        <section id="profile" style={{ maxWidth: "1120px", margin: "0 auto", padding: "50px 24px" }}>
          <Reveal>
            <Eyebrow t={t}>{c.profileEyebrow}</Eyebrow>
            <SectionTitle t={t}>{c.profileTitle}</SectionTitle>
          </Reveal>
          <div className="pf-grid2">
            <Reveal delay={80}>
              <SpotCard t={t} style={{ height: "100%" }}>
                <p style={{ fontSize: "15.5px", lineHeight: 1.75, color: t.text, margin: 0 }}>{c.profileBody}</p>
              </SpotCard>
            </Reveal>
            <Reveal delay={160}>
              <div className="pf-stats">
                {c.statCards.map((s, i) => (
                  <SpotCard key={i} t={t} style={{ padding: "20px" }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10.5px", letterSpacing: "0.08em", color: t.accent2, marginBottom: "8px", textTransform: "uppercase" }}>{s.label}</div>
                    <div style={{ fontSize: "14px", color: t.text, lineHeight: 1.4 }}>{s.value}</div>
                  </SpotCard>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" style={{ maxWidth: "1120px", margin: "0 auto", padding: "50px 24px" }}>
          <Reveal>
            <Eyebrow t={t}>{c.skillsEyebrow}</Eyebrow>
            <SectionTitle t={t}>{c.skillsTitle}</SectionTitle>
          </Reveal>
          <div className="pf-grid2">
            <Reveal delay={80}>
              <SpotCard t={t} style={{ height: "100%" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "16px", color: t.text, marginBottom: "20px" }}>{c.legacyLabel}</div>
                {c.legacySkills.map((s, i) => <Bar key={i} name={s.name} level={s.level} note={s.note} t={t} />)}
              </SpotCard>
            </Reveal>
            <Reveal delay={160}>
              <SpotCard t={t} style={{ height: "100%" }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: "16px", color: t.text, marginBottom: "20px" }}>{c.currentLabel}</div>
                {c.currentSkills.map((s, i) => <Bar key={i} name={s.name} level={s.level} note={s.note} t={t} />)}
              </SpotCard>
            </Reveal>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" style={{ maxWidth: "1120px", margin: "0 auto", padding: "50px 24px" }}>
          <Reveal>
            <Eyebrow t={t}>{c.projectsEyebrow}</Eyebrow>
            <SectionTitle t={t}>{c.projectsTitle}</SectionTitle>
            <p style={{ fontSize: "14.5px", color: t.textDim, marginTop: "-18px", marginBottom: "30px", maxWidth: "520px" }}>{c.projectsSub}</p>
          </Reveal>
          <div className="pf-grid3">
            {c.projects.map((p, i) => (
              <Reveal key={i} delay={i * 90}>
                <SpotCard t={t} style={{ height: "230px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ height: "80px", borderRadius: "12px", background: `linear-gradient(135deg, ${t.grad1}33, ${t.grad2}33)`, border: `1px solid ${t.border}` }} />
                  <div>
                    <div style={{ fontSize: "14.5px", fontWeight: 600, color: t.text, marginBottom: "4px" }}>{p.title}</div>
                    <div style={{ fontSize: "12.5px", color: t.textDim, lineHeight: 1.4 }}>{p.desc}</div>
                  </div>
                  <span className="pf-pill" style={{ alignSelf: "flex-start" }}>{p.tag}</span>
                </SpotCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CHANGELOG */}
        <section id="changelog" style={{ maxWidth: "1120px", margin: "0 auto", padding: "50px 24px" }}>
          <Reveal>
            <Eyebrow t={t}>{c.changelogEyebrow}</Eyebrow>
            <SectionTitle t={t}>{c.changelogTitle}</SectionTitle>
          </Reveal>
          <div style={{ position: "relative", paddingLeft: "28px" }}>
            <div style={{ position: "absolute", left: "5px", top: "6px", bottom: "6px", width: "2px", background: `linear-gradient(180deg, ${t.grad1}, ${t.grad2})`, borderRadius: "2px" }} />
            {c.changelog.map((item, i) => (
              <Reveal key={i} delay={i * 100} style={{ marginBottom: "18px" }}>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: "-28px", top: "26px", width: "12px", height: "12px", borderRadius: "50%", background: item.tag === "shipping" || item.tag === "en cours" ? t.accent2 : t.textDim, border: `2px solid ${t.bg}` }} />
                  <SpotCard t={t}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: t.accent, fontWeight: 500 }}>{item.v}</span>
                        <span style={{ fontSize: "15px", fontWeight: 600, color: t.text }}>{item.title}</span>
                      </div>
                      <span className="pf-pill" style={{ color: item.tag === "shipping" || item.tag === "en cours" ? t.accent2 : t.textDim, borderColor: item.tag === "shipping" || item.tag === "en cours" ? t.accent2 + "55" : t.border }}>
                        {item.tag}
                      </span>
                    </div>
                    <div style={{ fontSize: "13.5px", color: t.textDim, marginTop: "6px" }}>{item.desc}</div>
                  </SpotCard>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ maxWidth: "1120px", margin: "0 auto", padding: "50px 24px 30px" }}>
          <Reveal>
            <Eyebrow t={t}>{c.contactEyebrow}</Eyebrow>
            <SectionTitle t={t}>{c.contactTitle}</SectionTitle>
            <p style={{ fontSize: "14.5px", color: t.textDim, marginTop: "-18px", marginBottom: "30px", maxWidth: "480px" }}>{c.contactSub}</p>
          </Reveal>
          <div className="pf-grid2">
            <Reveal delay={80}>
              <SpotCard t={t}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <input placeholder={c.formName} />
                  <input placeholder={c.formEmail} />
                  <textarea rows={4} placeholder={c.formMessage} />
                  <MagneticButton className="pf-btn-primary" style={{ alignSelf: "flex-start" }}>{c.formSubmit}</MagneticButton>
                </div>
              </SpotCard>
            </Reveal>
            <Reveal delay={160}>
              <SpotCard t={t} style={{ height: "100%" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  {[[c.emailLabel, c.emailVal], [c.phoneLabel, c.phoneVal], [c.locationLabel, c.locationVal]].map(([k, v], i) => (
                    <div key={i}>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10.5px", letterSpacing: "0.08em", color: t.accent2, textTransform: "uppercase", marginBottom: "4px" }}>{k}</div>
                      <div style={{ fontSize: "14.5px", color: t.text }}>{v}</div>
                    </div>
                  ))}
                </div>
              </SpotCard>
            </Reveal>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: `1px solid ${t.border}`, marginTop: "30px" }}>
          <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "26px 24px", fontSize: "12.5px", color: t.textDim, textAlign: "center", display: "flex", flexDirection: "column", gap: "6px" }}>
            <div>{c.footer}</div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>{c.footerHint} ⌘K</div>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* ============================================================
   MAGNETIC BUTTON
   ============================================================ */
function MagneticButton({ children, className, style = {}, onClick }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };
  return (
    <button ref={ref} data-cursor="1" className={className} style={{ ...style, transition: "transform 0.15s ease" }} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      {children}
    </button>
  );
}
