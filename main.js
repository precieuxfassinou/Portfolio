/* Portfolio — Précieux Fassinou. i18n FR/EN · nav · reveal · formulaire. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var EN = {
    nav_about: "About", nav_work: "Skills", nav_projects: "Projects", nav_contact: "Contact", cv: "CV",
    hero_status_a: "Open to internships", hero_status_b: " — M2 Software Engineering, ISI Dakar",
    hero_lead: "I build products and tools that other people use.",
    hero_sub: "Software engineer in Dakar. Full-stack — Node.js, Django, Laravel, React — and AI integration, with a line of open-source work around Obsidian.",
    hero_cta_a: "View projects", hero_cta_b: "Get in touch",
    about_lead: "I work across the whole stack — <span class=\"mark\">from the API to the interface</span> — and I spend time wiring language models into real products.",
    about_body: "Alongside client and SaaS work, I maintain a small family of open-source Obsidian plugins. What drives me: shipping things that are useful, and removing the tedious work rather than piling on features.",
    f_role: "Role", f_role_v: "Software engineer", f_edu: "Education",
    f_edu_v: "M2 Software Engineering, ISI Dakar — Bachelor EPITECH Benin (2024)",
    f_loc: "Location", f_lang: "Languages", f_lang_v: "French, English, Fon, Idatcha", f_mail: "Email",
    work_title: "What I do", work_lead: "A product-minded full-stack profile, with real hands-on AI integration.",
    c1_n: "Backend & full-stack", c1_d: "Robust APIs, authentication, clean architecture. From prototype to production.",
    c2_n: "Frontend", c2_d: "Responsive, polished interfaces — from the component to the landing page that converts.",
    c3_n: "AI integration", c3_d: "Wiring a language model into a product, with human review where it matters.",
    c4_n: "Tools & open source", c4_d: "Tools other developers install: Obsidian plugins and Claude skills.",
    proj_title: "Projects", proj_lead: "Real work, live or open source. No mockups, no filler.",
    p_stella_k: "Project · AI", p_stella_d: "Full-stack customer-support chatbot: hybrid NLP, Google Gemini integration, real-time WebSocket messaging, JWT auth.",
    p_avisio_k: "SaaS · Frontend", p_avisio_d: "A SaaS that helps restaurants and shops collect Google reviews automatically. I designed and built the frontend: landing, sign-up flow, pricing.",
    link_live: "Live site", kind_obs: "Obsidian plugin · MIT", kind_skill: "Claude skill · MIT",
    p_faceless_d: "An Obsidian home page styled like a sci-fi HUD: checkpoints, idle projects, notes to revisit, deadlines and a weekly review.",
    p_galaxie_d: "A colorful 3D view of your Obsidian vault, one color per top-level folder. See your knowledge base as a galaxy.",
    p_mentor_d: "Guided lessons, quizzes and spaced repetition from your own notes, powered by Claude Code. Learn from your vault.",
    p_fs_d: "A Claude skill that gives an interface a signature and refuses AI-generated design patterns. A tool other developers install.",
    contact_big_a: "Let's talk", contact_lead: "An internship, a project, a question? Email is easiest.",
    ci_mail: "Email", ci_phone: "Phone",
    form_name: "Name", form_email: "Email", form_msg: "Message", form_send: "Send",
    form_ok: "Message sent. I'll get back to you soon.",
    form_ko: "Something went wrong. Email me directly at fassinouandre@gmail.com"
  };
  var ERR = { fr: { req: "Requis.", mail: "Email invalide." }, en: { req: "Required.", mail: "Invalid email." } };

  var FR = {}, lang = "fr";
  var tEls = [].slice.call(document.querySelectorAll("[data-i18n]"));
  tEls.forEach(function (el) { FR[el.getAttribute("data-i18n")] = el.innerHTML; });

  function apply(l) {
    lang = l;
    tEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = l === "en" ? EN[k] : FR[k];
      if (v != null) el.innerHTML = v;
    });
    document.documentElement.setAttribute("lang", l);
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === l);
    });
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });
  try { if (localStorage.getItem("lang") === "en") apply("en"); } catch (e) {}

  /* Nav border on scroll */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* Drawer */
  var drawer = document.getElementById("drawer");
  function setD(o) { drawer.classList.toggle("open", o); document.body.style.overflow = o ? "hidden" : ""; }
  var o = document.getElementById("nav-open"), c = document.getElementById("drawer-close");
  if (o) o.addEventListener("click", function () { setD(true); });
  if (c) c.addEventListener("click", function () { setD(false); });
  drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setD(false); }); });

  /* Reveal */
  var rv = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }

  /* Form */
  var form = document.getElementById("form");
  if (form) {
    var F = [
      { id: "c-name", e: "e-name", req: true },
      { id: "c-email", e: "e-email", req: true, mail: true },
      { id: "c-msg", e: "e-msg", req: true }
    ];
    var ok = document.getElementById("form-ok"), ko = document.getElementById("form-ko"),
        send = document.getElementById("send"), label = document.getElementById("send-label");
    function valid() {
      var good = true, E = ERR[lang] || ERR.fr;
      F.forEach(function (f) {
        var el = document.getElementById(f.id), er = document.getElementById(f.e), v = (el.value || "").trim();
        er.textContent = "";
        if (f.req && !v) { er.textContent = E.req; good = false; return; }
        if (f.mail && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { er.textContent = E.mail; good = false; }
      });
      return good;
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      ko.classList.remove("show");
      if (!valid()) return;
      var prev = label.textContent;
      label.textContent = lang === "en" ? "Sending…" : "Envoi…";
      send.disabled = true;
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) { form.reset(); ok.classList.add("show"); setTimeout(function () { ok.classList.remove("show"); }, 6000); }
          else { ko.classList.add("show"); }
        })
        .catch(function () { ko.classList.add("show"); })
        .finally(function () { label.textContent = prev; send.disabled = false; });
    });
  }
})();
