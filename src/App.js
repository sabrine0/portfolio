import React, { useState, useEffect } from "react";
import "./App.css";
import avatar from "./img.png";


/* ---------- TypeWriter ---------- */
function TypeWriter({ words, typingSpeed = 90, deletingSpeed = 50, pause = 1200 }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [subIndex, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className="typewriter">
      {words[wordIndex].slice(0, subIndex)}
      <span className="caret" aria-hidden="true" />
    </span>
  );
}

/* ---------- Modal ---------- */
function Modal({ open, onClose, title, subtitle, children, t }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal card glow" onClick={(e)=>e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label={t.close}>✖</button>
        <h3 className="modal-title">{title}</h3>
        {subtitle && <p className="modal-subtitle">{subtitle}</p>}
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Strings (EN / AR) ---------- */
const STR = {
  en: {
    nav: { about:"About", exp:"Experience", proj:"Projects", edu:"Education", skills:"Skills", langs:"Languages", hi:"Say Hi" },
    tag: "Software Engineer • AI & Digitalisation ",
    hero_1: "I’m a",
    hero_2: "— currently coding",
    hero_3: "… always with a fun twist 💃",
    roles: ["Software Engineer", "AI Developer", "Problem Solver"],
    about_title: "About Me",
    about_p1: "Fresh Software Engineer (Master-equivalent). Passionate about full-stack and AI. Currently developing",
    about_p2: "Work projects are described at a high level to respect confidentiality.",
    chips: ["React", "ASP.NET Core", "Laravel", "Flutter", "SQL Server", "AI / CV"],
    exp_title: "Experience",
    click: "Click for details ↗",
    proj_title: "Projects",
    edu_title: "Education",
    skills_title: "Skills",
    langs_title: "Languages",
    langs_levels: { native:"Native", fluent:"Fluent", good:"Good", basic:"Basic" },
    contact_title: "Contact",
    email: "Email Me",
    whatsapp: "WhatsApp",
    call: "Call Me",
    location: "Casablanca, Morocco ",
    highlights: "Highlights",
    stack: "Stack",
    details: "Details",
    close: "Close",
    theme: "Theme",
    lang_label: "Language",
  },
  ar: {
    nav: { about:"نبذة", exp:"الخبرات", proj:"المشاريع", edu:"التعليم", skills:"المهارات", langs:"اللغات", hi:"تواصل" },
    tag: "مهندسة برمجيات • ذكاء اصطناعي ",
    hero_1: "أنا",
    hero_2: "— أشتغل حاليًا على",
    hero_3: "… وبأسلوب ممتع دائمًا 💃",
    roles: ["مهندسة برمجيات", "مطوّرة ذكاء اصطناعي", "حلّالة مشكلات"],
    about_title: "عنّي",
    about_p1: "مهندسة برمجيات (ما يعادل ماستر). مهتمة بالتطوير الشامل والذكاء الاصطناعي. أعمل الآن على",
    about_p2: "المشاريع العملية مذكورة بشكل عام حفاظًا على السرّية.",
    chips: ["React", "ASP.NET Core", "Laravel", "Flutter", "SQL Server", "الذكاء الاصطناعي/الرؤية"],
    exp_title: "الخبرات",
    click: "اضغطي للتفاصيل ↗",
    proj_title: "المشاريع",
    edu_title: "التعليم",
    skills_title: "المهارات",
    langs_title: "اللغات",
    langs_levels: { native:"اللغة الأم", fluent:"طلاقة", good:"جيد", basic:"أساسي" },
    contact_title: "تواصل",
    email: "راسليني",
    whatsapp: "واتساب",
    call: "اتصال",
    location: "الدار البيضاء، المغرب   ",
    highlights: "أبرز الإنجازات",
    stack: "التقنيات",
    details: "تفاصيل",
    close: "إغلاق",
    theme: "الوضع",
    lang_label: "اللغة",
  },
};

/* ---------- Data (EN/AR copies) ---------- */
const EXPERIENCE = [
  {
    company: { en:"ALGO Consulting Group", ar:"ALGO Consulting Group" },
    role: { en:"Full-Stack Developer Intern", ar:"متدرّبة مطوّرة Full-Stack" },
    location: { en:"Rabat, MA", ar:"الرباط، المغرب" },
    period: "Mar–Jul 2025",
    bullets: {
      en: [
        "React.js UI + REST API integration.",
        "ASP.NET Core services & performance tuning.",
        "Agile teamwork & delivery."
      ],
      ar: [
        "واجهات React.js ودمج REST API.",
        "خدمات ASP.NET Core وتحسين الأداء.",
        "عمل جماعي بأسلوب Agile وتسليم مستمر."
      ]
    },
    stack: ["React", "ASP.NET Core", "SQL Server", "Git", "Postman"]
  },
  {
    company: { en:"SupMTI Rabat", ar:"SupMTI الرباط" },
    role: { en:"AI Developer (Academic & Internship)", ar:"مطوّرة ذكاء اصطناعي (أكاديمي + تدريب)" },
    location: { en:"Rabat, MA", ar:"الرباط، المغرب" },
    period: "Jan–Jul 2024",
    bullets: {
      en: [
        "Real-time object detection for visually impaired.",
        "Live video processing + audio feedback.",
        "Embedded, accessible intelligent solution."
      ],
      ar: [
        "اكتشاف أجسام لحظي لذوي الإعاقة البصرية.",
        "معالجة فيديو آنية مع تنبيه صوتي.",
        "حل ذكي مُدمج سهل الوصول."
      ]
    },
    stack: ["Python", "OpenCV", "TensorFlow", "Audio I/O"]
  },
  {
    company: { en:"IT.B.PLANET Software", ar:"IT.B.PLANET للبرمجيات" },
    role: { en:"Full-Stack Developer Intern", ar:"متدرّبة مطوّرة Full-Stack" },
    location: { en:"Rabat, MA", ar:"الرباط، المغرب" },
    period: "Mar 2023 – May 2024",
    bullets: {
      en: ["Laravel backend + front integration.", "DB design, CRUD features & user flows."],
      ar: ["باك-إند Laravel مع الدمج بالواجهة.", "تصميم قاعدة البيانات وعمليات CRUD وتدفّقات المستخدم."]
    },
    stack: ["Laravel", "PHP", "MySQL", "Bootstrap", "Git"]
  },
  {
    company: { en:"TOMORROW SARL", ar:"TOMORROW SARL" },
    role: { en:"Full-Stack Developer Intern", ar:"متدرّبة مطوّرة Full-Stack" },
    location: { en:"Casablanca, MA", ar:"الدار البيضاء، المغرب" },
    period: "Mar – May 2022",
    bullets: {
      en: ["E-commerce platform build.", "Symfony backend, Twig/Bootstrap UI, MySQL."],
      ar: ["بناء منصّة تجارة إلكترونية.", "باك-إند Symfony وواجهة Twig/Bootstrap وقاعدة MySQL."]
    },
    stack: ["Symfony", "Twig", "Bootstrap", "MySQL"]
  }
];

const PROJECTS = [
  {
    name: { en:"Missions App", ar:"تطبيق Missions" },
    period: "2024–2025",
    tagline: {
      en:"Travel gamification with map, missions, reels & chat.",
      ar:"لعبنة السفر بخريطة ومهمّات وريلز ودردشة."
    },
    details: {
      en:[
        "Discovery, progress tracking, social reels & chat.",
        "Clean architecture to swap dummy → real backend.",
        "Mobile builds with LAN debug to local Node API."
      ],
      ar:[
        "اكتشاف المهمّات وتتبع التقدّم وريلز اجتماعية ودردشة.",
        "معمارية نظيفة لتبديل باك-إند تجريبي إلى حقيقي.",
        "بناءات موبايل مع تصحيح عبر الشبكة لواجهة Node."
      ]
    },
    stack: ["Flutter", "Node", "Firebase/Firestore"],
    emoji: "🗺️",
  },
  {
    name: { en:"AI Traffic Light System", ar:"نظام إشارات مرور بالذكاء الاصطناعي" },
    period: "2025",
    tagline: {
      en:"Adaptive signals using ML to reduce congestion & improve safety.",
      ar:"إشارات متكيّفة بالذكاء الاصطناعي لتقليل الازدحام وتحسين السلامة."
    },
    details: {
      en:[
        "Computer vision + ML heuristics for phase timing.",
        "Future: bus/emergency priority & cloud dashboards."
      ],
      ar:[
        "رؤية حاسوبية وخوارزميات ML لتوقيت المراحل.",
        "مستقبلاً: أولوية للحافلات والطوارئ ولوحات سحابية."
      ]
    },
    stack: ["Python", "AI/ML", "IoT (sensors)"],
    emoji: "🚦",
  },
  {
    name: { en:"Consular Digitalisation (PFE)", ar:"رقمنة المصالح القنصلية (مشروع تخرّج)" },
    period: "2024–2025",
    tagline: {
      en:"Back-office services, secure APIs, clean UI for workflows.",
      ar:"خدمات خلفية وواجهات برمجية آمنة وواجهة نظيفة لسير العمل."
    },
    details: {
      en:[
        "Auth (JWT), CRUD modules, operators & funeral homes flows.",
        "Reusable forms/lists, role-based access."
      ],
      ar:[
        "مصادقة (JWT) ووحدات CRUD وتدفّقات للمتعاملين.",
        "نماذج/قوائم قابلة لإعادة الاستخدام وصلاحيات بالأدوار."
      ]
    },
    stack: ["ASP.NET Core", "React", "SQL Server"],
    emoji: "🏛️",
  },
  {
    name: { en:"Article Management CMS", ar:"نظام مقالات (CMS)" },
    period: "2023",
    tagline: {
      en:"Web CMS for articles with CRUD & roles.",
      ar:"نظام ويب لإدارة المقالات مع CRUD وصلاحيات."
    },
    details: {
      en:["Admin + editors, categories, search, pagination."],
      ar:["مدير ومحرّرون، تصنيفات، بحث وترقيم صفحات."]
    },
    stack: ["Laravel", "MySQL", "Bootstrap"],
    emoji: "📰",
  },
  {
    name: { en:"Job Offers Portal", ar:"بوابة عروض عمل" },
    period: "2022",
    tagline: {
      en:"Simple job board & submissions.",
      ar:"لوحة وظائف بسيطة وتقديم ترشيحات."
    },
    details: {
      en:["Company posting, candidate apply, email notifications."],
      ar:["نشر للشركات، تقديم من المرشحين، تنبيهات بريدية."]
    },
    stack: ["Laravel", "PHP", "MySQL"],
    emoji: "💼",
  }
];

const EDUCATION = [
  {
    degree: { en:"Diplôme d’Ingénieur en Systèmes Informatiques", ar:"دبلوم مهندس في الأنظمة المعلوماتية" },
    place: { en:"SupMTI Rabat", ar:"SupMTI الرباط" },
    years: "2023–2025"
  },
  {
    degree: { en:"Diplôme en Ingénierie des Systèmes d’Information", ar:"دبلوم هندسة نظم المعلومات" },
    place: { en:"SupMTI Rabat", ar:"SupMTI الرباط" },
    years: "2021–2023"
  },
  {
    degree: { en:"Technicienne Spécialisée en Développement Informatique", ar:"تقنية متخصصة في تطوير المعلومات" },
    place: { en:"ISTA CRM Rabat", ar:"ISTA CRM الرباط" },
    years: "2020–2022"
  },
  {
    degree: { en:"Baccalauréat – Experimental Sciences (Physics/Chemistry)", ar:"بكالوريا علوم تجريبية (فيزياء/كيمياء)" },
    place: { en:"Lycée GALILEO", ar:"ثانوية GALILEO" },
    years: "2019"
  }
];

const SKILLS = {
  heads: {
    en:["Front-End","Back-End / Full-Stack","APIs & Real-Time","AI & Data","Tools","Methods"],
    ar:["الواجهة الأمامية","الواجهة الخلفية/الشاملة","واجهات برمجة وتدفّق لحظي","الذكاء الاصطناعي والبيانات","أدوات","منهجيات"]
  },
  frontend: ["React.js","JavaScript (ES6+)","HTML5","CSS3","Bootstrap","Tailwind","Zustand/Redux/Context"],
  backend: ["ASP.NET Core","Laravel","PHP","C#","Razor Pages","EF Core","MySQL","SQL Server"],
  realtime_api: ["RESTful APIs","WebSockets","Twilio API","Axios","Stripe"],
  ai_data: ["ML Fundamentals","Classification","Computer Vision (OpenCV, TensorFlow)"],
  tools: ["Git/GitHub","Postman","VS/VS Code","Figma"],
  methods: ["Responsive UI/UX","Agile","Component Architecture","Clean Code"]
};

/* ---------- Languages (spoken) ---------- */
const LANGUAGES = [
  { flag:"🇲🇦", name:{en:"Arabic", ar:"العربية"},   level:"native" },
  { flag:"🇫🇷", name:{en:"French", ar:"الفرنسية"},  level:"fluent" },
  { flag:"🇬🇧", name:{en:"English", ar:"الإنجليزية"}, level:"good" },
];

/* ---------- App ---------- */
export default function App() {
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const t = STR[lang];

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const [modal, setModal] = useState({ open:false, title:"", subtitle:"", content:null });

  const openExp = (e) => {
    setModal({
      open: true,
      title: `${e.role[lang]} — ${e.company[lang]}`,
      subtitle: `${e.location[lang]} • ${e.period}`,
      content: (
        <>
          <h4>{t.highlights}</h4>
          <ul className="bullets">{e.bullets[lang].map((b,i)=><li key={i}>{b}</li>)}</ul>
          <h4>{t.stack}</h4>
          <ul className="tags">{e.stack.map((s,i)=><li key={i}>{s}</li>)}</ul>
        </>
      )
    });
  };

  const openProject = (p) => {
    setModal({
      open: true,
      title: `${p.emoji || "📦"} ${p.name[lang]}`,
      subtitle: `${p.period} • ${p.tagline[lang]}`,
      content: (
        <>
          <h4>{t.details}</h4>
          <ul className="bullets">{p.details[lang].map((d,i)=><li key={i}>{d}</li>)}</ul>
          <h4>{t.stack}</h4>
          <ul className="tags">{p.stack.map((s,i)=><li key={i}>{s}</li>)}</ul>
          <p className="note">* {lang==="en"
            ? "Client/work projects shown at a high level to respect confidentiality."
            : "المشاريع العملية مذكورة بشكل عام مراعاةً للسرّية."}
          </p>
        </>
      )
    });
  };

  return (
    <div className="site">
      {/* lively background */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="stars" aria-hidden />

      <header className="hero">
        <nav className="nav">
          <a href="#about">👋 {t.nav.about}</a>
          <a href="#experience">🛠️ {t.nav.exp}</a>
          <a href="#projects">🎯 {t.nav.proj}</a>
          <a href="#education">🎓 {t.nav.edu}</a>
          <a href="#skills">🧠 {t.nav.skills}</a>
          <a href="#languages">🗣️ {t.nav.langs}</a>
          <a href="#contact" className="cta">{t.nav.hi} ✉️</a>

          <div className="toolbar">
            <button className="btn tiny" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>
              {t.theme}: {theme==="dark"?"🌙":"☀️"}
            </button>

            {/* Language dropdown */}
            <label className="visually-hidden" htmlFor="langSel">{t.lang_label}</label>
            <select
              id="langSel"
              className="lang-select"
              value={lang}
              onChange={(e)=>setLang(e.target.value)}
            >
              <option value="en">English 🇬🇧</option>
              <option value="ar">العربية 🇸🇦</option>
            </select>
          </div>
        </nav>

        <div className="hero-inner">
          <p className="tag">{t.tag}</p>
          <h1 className="title">Sabrine Essaket <span className="sparkles">✨</span></h1>
          <p className="subtitle">
            {t.hero_1} <TypeWriter words={t.roles} /> {t.hero_2}{" "}
            <strong>{lang==="en" ? "Missions" : "Missions"}</strong> &{" "}
            <strong>{lang==="en" ? "AI Traffic Lights" : "إشارات المرور بالذكاء الاصطناعي"}</strong> {t.hero_3}
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn primary pulse">{lang==="en"?"See Projects":"شاهدي المشاريع"} 🚀</a>
            <a href="#contact" className="btn ghost">{lang==="en"?"Contact Me":"تواصلي معي"} 💌</a>
          </div>
        </div>
        <div className="wave" aria-hidden />
      </header>

      <main className="container">
        {/* About */}
        <section id="about" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">👩‍💻</span> {t.about_title}</h2>
          <div className="about">
            <img className="avatar" src={avatar} alt="Sabrine avatar" />
            <p>
              {t.about_p1} <strong>Missions</strong> & <strong>{lang==="en"?"AI Traffic Light System":"نظام إشارات مرور بالذكاء الاصطناعي"}</strong>.
              {" "}{t.about_p2}
            </p>
          </div>
          <ul className="chips">{t.chips.map((c,i)=><li key={i}>{c}</li>)}</ul>
        </section>

        {/* Experience */}
        <section id="experience" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">🧩</span> {t.exp_title}</h2>
          <ul className="timeline">
            {EXPERIENCE.map((e, i) => (
              <li key={i} className="clickable lift" onClick={() => openExp(e)}>
                <span className="when">{e.period}</span>
                <div className="what">
                  <strong>{e.role[lang]}</strong> — {e.company[lang]}
                  <div className="muted">{e.location[lang]}</div>
                  <span className="more">{t.click}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Projects */}
        <section id="projects" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">🎨</span> {t.proj_title}</h2>
          <div className="grid">
            {PROJECTS.map((p, i) => (
              <article className="proj card hover-pop clickable glossy" key={i} onClick={() => openProject(p)}>
                <h3>{p.emoji} {p.name[lang]}</h3>
                <p className="muted">{p.period}</p>
                <span className="more">{t.click}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">🎓</span> {t.edu_title}</h2>
          <div className="edu">
            {EDUCATION.map((ed, i) => (
              <div className="edu-item lift" key={i}>
                <div className="cap">🎓</div>
                <div>
                  <strong>{ed.degree[lang]}</strong>
                  <div className="muted">{ed.place[lang]} — {ed.years}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">💡</span> {t.skills_title}</h2>
          <div className="skills">
            {[SKILLS.frontend, SKILLS.backend, SKILLS.realtime_api, SKILLS.ai_data, SKILLS.tools, SKILLS.methods]
              .map((arr, idx) => (
                <div key={idx}>
                  <h4>{SKILLS.heads[lang][idx]}</h4>
                  <ul>{arr.map((s,i)=><li key={i}>{s}</li>)}</ul>
                </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section id="languages" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">🗣️</span> {t.langs_title}</h2>
          <ul className="langs">
            {LANGUAGES.map((L, i) => (
              <li className="lang chip" key={i} title={L.name[lang]}>
                <span className="flag">{L.flag}</span>
                <span className="lname">{L.name[lang]}</span>
                <span className="llevel">{t.langs_levels[L.level]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="section card floaty glow">
          <h2 className="section-title"><span className="emoji-bounce">📫</span> {t.contact_title}</h2>
          <div className="contact">
            <a className="btn primary" href="mailto:sabrineessaket@gmail.com">{t.email} ✉️</a>
            <a className="btn" href="https://linkedin.com/in/sabrine-essaket" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href="https://github.com/sabrine0" target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href="https://wa.me/212762521553" target="_blank" rel="noreferrer">{t.whatsapp}</a>
            <a className="btn ghost" href="tel:+212762521553">{t.call} 📞</a>
          </div>
          <p className="small">{t.location}</p>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sabrine Essaket • Built with React ⚛️ — Made with fun ✨</p>
      </footer>

      <Modal
        open={modal.open}
        onClose={() => setModal({ open:false })}
        title={modal.title}
        subtitle={modal.subtitle}
        t={t}
      >
        {modal.content}
      </Modal>
    </div>
  );
}
