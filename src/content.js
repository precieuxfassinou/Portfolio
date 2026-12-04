// Contenu bilingue FR/EN + données projets. Source unique de vérité.

export const STR = {
  fr: {
    nav_about: "Approche", nav_work: "Savoir-faire", nav_projects: "Projets", nav_contact: "Contact", cv: "CV",
    pitch: "Je construis des produits et des outils que d'autres utilisent.",
    sub: "Full-stack et intégration IA pour livrer un produit en ligne.",
    about_head: "Approche",
    about_body: "Je travaille sur toute la chaîne, de l'API à l'interface, et je porte le projet : conçu, codé, testé, mis en ligne. À côté des projets produit, je maintiens des outils open source que d'autres développeurs installent.",
    work_head: "Savoir-faire",
    proj_head: "Projets",
    m_role: "Rôle",
    others_h: "Autres outils open source",
    c_big: "Parlons-en",
    c_lead: "Un projet, une question ? Le plus simple est l'email.",
    ci_mail: "Email", ci_phone: "Téléphone",
    form_name: "Nom", form_email: "Email", form_msg: "Message", form_send: "Envoyer", form_sending: "Envoi…",
    form_ok: "Message envoyé. Je vous réponds vite.",
    form_ko: "Une erreur est survenue. Écrivez-moi directement à fassinouandre@gmail.com",
    err_req: "Requis.", err_mail: "Email invalide.",
  },
  en: {
    nav_about: "Approach", nav_work: "Skills", nav_projects: "Projects", nav_contact: "Contact", cv: "CV",
    pitch: "I build products and tools that other people use.",
    sub: "Full-stack and AI integration to ship a live product.",
    about_head: "Approach",
    about_body: "I work across the whole stack, from the API to the interface, and I carry the project through: designed, coded, tested, shipped. Alongside product work, I maintain open-source tools other developers install.",
    work_head: "Skills",
    proj_head: "Projects",
    m_role: "Role",
    others_h: "Other open-source tools",
    c_big: "Let's talk",
    c_lead: "A project, a question? Email is easiest.",
    ci_mail: "Email", ci_phone: "Phone",
    form_name: "Name", form_email: "Email", form_msg: "Message", form_send: "Send", form_sending: "Sending…",
    form_ok: "Message sent. I'll get back to you soon.",
    form_ko: "Something went wrong. Email me directly at fassinouandre@gmail.com",
    err_req: "Required.", err_mail: "Invalid email.",
  },
};

export const LEAD = {
  fr: { pre: "Je fais d'une idée un ", em: "produit en ligne", post: ". Et je branche l'IA là où elle fait gagner du temps." },
  en: { pre: "I turn an idea into a ", em: "live product", post: ". And I wire AI in where it saves time." },
};

export const VALUES = {
  fr: [
    "Je livre en ligne, pas en maquette.",
    "L'IA là où elle sert, avec un garde-fou humain.",
    "Le projet entier mené seul, jusqu'à la mise en ligne.",
    "Communication claire et asynchrone, par email.",
  ],
  en: [
    "I ship live, not in mockups.",
    "AI where it helps, with a human safeguard.",
    "The whole project run solo, through to launch.",
    "Clear, asynchronous communication, by email.",
  ],
};

export const CAPS = [
  {
    name: { fr: "Backend & full-stack", en: "Backend & full-stack" },
    desc: {
      fr: "APIs, authentification, architecture claire. Du prototype à la mise en ligne.",
      en: "APIs, authentication, clean architecture. From prototype to production.",
    },
    tech: "Django / DRF · Laravel · Node.js / Express · PostgreSQL · MongoDB",
  },
  {
    name: { fr: "Frontend", en: "Frontend" },
    desc: {
      fr: "Interfaces responsives et soignées, du composant jusqu'à la landing qui convertit.",
      en: "Responsive, polished interfaces, from the component to the landing page that converts.",
    },
    tech: "React · TypeScript · HTML / CSS",
  },
  {
    name: { fr: "Intégration IA", en: "AI integration" },
    desc: {
      fr: "Brancher un modèle de langage sur un produit, avec validation humaine quand il le faut.",
      en: "Wiring a language model into a product, with human review where it matters.",
    },
    tech: "Google Gemini · Chatbots / NLP · Claude Code · temps réel",
  },
  {
    name: { fr: "Outils & open source", en: "Tools & open source" },
    desc: {
      fr: "Des outils que d'autres développeurs installent : plugins Obsidian et skills Claude.",
      en: "Tools other developers install: Obsidian plugins and Claude skills.",
    },
    tech: "TypeScript · Plugins Obsidian · Skills Claude · Git",
  },
];

export const CASES = [
  {
    name: "Avisio",
    year: { fr: "SaaS · 2026", en: "SaaS · 2026" },
    role: { fr: "Solo, produit et full-stack", en: "Solo, product and full-stack" },
    p1: {
      fr: "Les restaurants et hôtels indépendants vivent de leur note Google, mais relancer chaque client à la main ne tient pas dans un service. Avisio automatise la demande d'avis au bon moment. J'ai construit tout le produit : conception, front, parcours d'inscription, et la mise en conformité pour vendre en Europe.",
      en: "Independent restaurants and hotels live by their Google rating, but chasing each customer by hand doesn't scale. Avisio automates the review request at the right moment. I built the whole product: design, frontend, sign-up flow, and the compliance work needed to sell across Europe.",
    },
    p2: {
      fr: "Le point dur n'était pas le code mais la conformité : facturer un abonnement dans plusieurs pays en restant en règle sur la TVA et le RGPD. J'ai choisi un merchant of record pour porter la fiscalité multi-pays, et bâti les relances sur une base conforme. La vitrine est en ligne sur getavisio.com, le produit en phase de lancement.",
      en: "The hard part wasn't the code but compliance: billing a subscription across several countries while staying right on VAT and GDPR. I chose a merchant of record to carry multi-country tax, and built the follow-ups on a compliant base. The site is live at getavisio.com, the product in launch phase.",
    },
    tags: ["React", "JavaScript", "Dodo Payments", "RGPD", "Brevo"],
    link: { href: "https://getavisio.com", label: { fr: "Site en ligne", en: "Live site" } },
    shot: { src: "/avisio.png", alt: { fr: "Avisio, page d'accueil du SaaS d'avis clients", en: "Avisio, SaaS homepage for customer reviews" } },
  },
  {
    name: "Stella",
    year: { fr: "Chatbot de support · 2026", en: "Support chatbot · 2026" },
    role: { fr: "Solo, full-stack", en: "Solo, full-stack" },
    p1: {
      fr: "Un support client qui répond tout de suite, sans embaucher. Stella est un chatbot de support que j'ai construit en entier, de l'API à l'interface, avec un espace d'administration pour suivre les conversations.",
      en: "Customer support that answers immediately, without hiring. Stella is a support chatbot I built in full, from the API to the interface, with an admin area to follow conversations.",
    },
    p2: {
      fr: "Un modèle de langage est branché derrière une API maison, avec de la messagerie en temps réel et de l'authentification. Déployé sur Vercel.",
      en: "A language model sits behind a custom API, with real-time messaging and authentication. Deployed on Vercel.",
    },
    tags: ["Node.js", "Express", "React", "temps réel", "Gemini"],
    link: { href: "https://github.com/precieuxfassinou/chatbot-api", label: { fr: "GitHub", en: "GitHub" } },
    shot: { src: "/stella-login.png", alt: { fr: "Stella, écran de connexion du chatbot de support", en: "Stella, support chatbot login screen" } },
  },
  {
    name: "faceless",
    year: { fr: "Plugin Obsidian · 2026", en: "Obsidian plugin · 2026" },
    role: { fr: "Auteur, open source", en: "Author, open source" },
    p1: {
      fr: "Faire d'Obsidian un poste de pilotage. faceless remplace la page d'accueil par un HUD façon science-fiction (briefing du matin, projets en veille, notes à revoir, échéances), et il parle : briefing lu à voix haute et questions-réponses sur le vault.",
      en: "Turning Obsidian into a cockpit. faceless replaces the home page with a sci-fi HUD (morning briefing, idle projects, notes to revisit, deadlines), and it talks: the briefing is read aloud and you can ask the vault questions.",
    },
    p2: {
      fr: "Choix structurant : aucune clé d'API dans le vault. L'IA passe par Claude et des tâches planifiées plutôt que par une clé stockée en clair, pour que n'importe qui puisse l'installer sans exposer ses accès. Open source sur GitHub.",
      en: "Key choice: no API key in the vault. The AI goes through Claude and scheduled tasks rather than a key stored in clear text, so anyone can install it without exposing their credentials. Open source on GitHub.",
    },
    tags: ["TypeScript", "Obsidian API", "open source"],
    link: { href: "https://github.com/precieuxfassinou/faceless", label: { fr: "GitHub", en: "GitHub" } },
    shot: null,
  },
];

export const OTHERS = [
  {
    name: "galaxie-3d", kind: "Obsidian",
    desc: { fr: "Vue 3D du vault, une couleur par dossier de premier niveau.", en: "A 3D view of the vault, one color per top-level folder." },
    href: "https://github.com/precieuxfassinou/galaxie-3d",
  },
  {
    name: "mentor", kind: "Obsidian",
    desc: { fr: "Leçons guidées et quiz construits à partir de ses propres notes, avec Claude Code.", en: "Guided lessons and quizzes built from your own notes, with Claude Code." },
    href: "https://github.com/precieuxfassinou/mentor",
  },
  {
    name: "frontend-signature", kind: "Claude skill",
    desc: { fr: "Skill Claude qui donne une signature à une interface et refuse les patterns de design IA.", en: "A Claude skill that gives an interface a signature and refuses AI design patterns." },
    href: "https://github.com/precieuxfassinou/frontend-signature",
  },
];
