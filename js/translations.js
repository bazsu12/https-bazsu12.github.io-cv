/* =========================================================
   Angol fordítások
   ---------------------------------------------------------
   A magyar szöveg az index.html-ben van. Itt minden kulcshoz
   (az index.html-ben data-i18n="kulcs") az angol változat tartozik.
   Ha egy kulcs hiányzik innen, angolul is a magyar szöveg marad,
   és a böngésző konzoljában figyelmeztetés jelenik meg.
   HTML-t (pl. <strong>, <em>, <span>) is írhatsz a szövegekbe.
   ========================================================= */

const TRANSLATIONS_EN = {
  // Oldal címe és leírása
  "meta.title": "Balázs Berta - Software Developer",
  "meta.description": "Online CV of Balázs Berta - software developer.",

  // Általános
  "name": "Balázs Berta",
  "skip": "Skip to content",
  "logo.label": "Back to top",
  "nav.label": "Main navigation",
  "lang.label": "Váltás magyarra",
  "theme.label": "Toggle light / dark mode",
  "socials.label": "Contact links",
  "scroll.label": "Scroll down",

  // Menü
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.education": "Education",
  "nav.contact": "Contact",

  // Hero
  "hero.status": "Open to new opportunities",
  "hero.title": 'Hi, I\'m <span class="hero__name">Balázs Berta</span>, a <span class="gradient-text">software developer</span>.',
  "hero.cta.projects": "My projects",
  "hero.cta.contact": "Get in touch",
  "hero.card1.value": "Entry-level",
  "hero.card2.label": "projects",

  // Rólam
  "about.eyebrow": "01 · About",
  "about.title": "A few words about me",
  "about.p1": "I'm a software developer from Pécs. So far I have mostly worked on the <strong>frontend</strong>, but during university I gained a lot of new knowledge, and I would like to work as a <strong>full-stack</strong> developer.",
  "about.p2": "I like clean, readable code and simple, focused design. When working in a team, I value open communication and code reviews. In my free time I run, play football, go to the gym and experiment with new technologies.",
  "about.fact.location": "Location",
  "about.fact.work": "Work mode",
  "about.fact.workValue": "On-site / Hybrid / Remote",
  "about.fact.focus": "Focus",
  "about.fact.focusValue": "Full-Stack",
  "about.fact.languages": "Languages",
  "about.fact.languagesValue": "Hungarian, English (B2)",

  // Tapasztalat
  "exp.eyebrow": "02 · Experience",
  "exp.title": "Work experience",
  "exp.current": "Internship",
  "exp.1.date": "Jul - Sep 2026",
  "exp.1.role": "Web Developer Intern",
  "exp.1.item1": "Developing a B2B access management customer portal with Vue 3 + JavaScript.",
  "exp.1.item2": "Built a reusable component library that made building new pages about 30% faster.",
  "exp.1.item3": "As part of a new project, I was given a degree of creative freedom to design and develop the interface of an access management web application.",

  // Projektek
  "projects.eyebrow": "03 · Projects",
  "projects.title": "Selected projects",
  "projects.filterLabel": "Filter projects",
  "projects.filter.all": "All",
  "projects.thesis": "Thesis",
  "projects.own": "Professional project",
  "projects.university": "University project",
  "projects.1.title": "HRI-IT - Loyalty reward tracking module",
  "projects.1.desc": "I developed the interface and the back-end processes within the university's existing HR management web application. The goal of the project is for the system to handle the long-service awards due every 5 years semi-automatically, making the HR department's work easier.",
  "projects.2.desc": "Developing the interface of an access management web application. Used by <strong>MBH</strong> Bank, <strong>Generali</strong> and <strong>Alfa</strong> Insurance.",
  "projects.3.title": "LoLaBa",
  "projects.3.desc": "A drag &amp; drop photo and album editor desktop application. I built it together with two fellow students.",

  // Készségek
  "skills.eyebrow": "04 · Skills",
  "skills.title": "What I've worked with",
  "skills.backend": "Backend & databases",
  "skills.tools": "Tools",
  "skills.docker": "Docker (basics)",
  "skills.soft": "Soft skills",
  "skills.soft.1": "Teamwork",
  "skills.soft.2": "Problem solving",
  "skills.soft.3": "Fast learner",
  "skills.soft.4": "Attention to detail",
  "skills.soft.5": "Communication",
  "skills.legend": '<span class="chip chip--strong chip--mini">Highlighted</span> = more experienced',

  // Tanulmányok
  "edu.eyebrow": "05 · Education",
  "edu.title": "Education & languages",
  "edu.1.degree": "BSc in Business Informatics",
  "edu.1.school": "University of Pannonia, Veszprém · Faculty of Information Technology",
  "edu.1.note": "Thesis: <em>“Implementation of a long-service award tracking system”</em>",
  "edu.2.degree": "Advanced-level secondary school leaving exam in IT",
  "edu.2.school": "Illyés Gyula Secondary School, Dombóvár",

  // Nyelvek
  "lang.title": "Languages",
  "lang.hu": "Hungarian",
  "lang.native": "Native",
  "lang.en": "English",
  "lang.enLevel": "B2 · complex",

  // Kapcsolat
  "contact.eyebrow": "06 · Contact",
  "contact.title": "Let's work together!",
  "contact.lead": "I'm looking for a junior software developer position. If you think I'd be a good fit for your team, feel free to write or call me!",
  "contact.copy": "Copy address",

  // Lábléc
  "footer.made": "Built with HTML, CSS and JavaScript.",
  "footer.top": "Back to top ↑",
};

// A JavaScriptből megjelenített szövegek (mindkét nyelven)
const UI_TEXTS = {
  hu: {
    menuOpen: "Menü megnyitása",
    menuClose: "Menü bezárása",
    copied: "✓ E-mail-cím kimásolva",
  },
  en: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    copied: "✓ Email address copied",
  },
};
