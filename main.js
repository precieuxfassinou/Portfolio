/* =========================================================================
   Portfolio — Précieux Fassinou
   i18n FR/EN · nav mobile · reveal on scroll · formulaire Formspree
   ========================================================================= */
(function () {
  "use strict";

  /* JS actif → on autorise les reveals à masquer puis révéler. Sans JS, le
     contenu reste visible (règle anti-slop : ne jamais gater la visibilité). */
  document.documentElement.classList.add("js");

  /* ---------- i18n : EN (le FR est le défaut dans le HTML) ---------- */
  var EN = {
    nav_home: "Home", nav_about: "About", nav_skills: "Skills",
    nav_projects: "Projects", nav_contact: "Contact", cv_download: "CV",
    hero_status_tag: "Open to internships",
    hero_status: "· M2 Software Engineering, ISI Dakar",
    hero_lead: "I build products and tools that other people use.",
    hero_sub: "Software engineer based in Dakar. Full-stack (Node.js, Django, Laravel, React) and AI integration, with a line of open-source work around Obsidian.",
    hero_btn_projects: "View projects", hero_btn_contact: "Get in touch",
    hc_role_k: "Role", hc_role_v: "Software engineer", hc_edu_k: "Education",
    hc_base_k: "Based in", hc_focus_k: "Focus", hc_focus_v: "Full-stack · AI integration",
    about_label: "About", about_title: "Who I am",
    il_location: "Location", il_email: "Email", il_phone: "Phone",
    il_langs: "Languages", il_langs_v: "French (fluent), English (intermediate), Fon, Idatcha",
    il_edu: "Education", il_edu_v: "Bachelor — EPITECH Benin (2024)<br />M2 Software Engineering — ISI Dakar (ongoing)",
    about_bio1: "I'm a <strong>software engineer</strong>, comfortable across the whole stack: API design, SQL and NoSQL databases, React interfaces, and plugging language models into real products.",
    about_bio2: "Alongside client and SaaS work, I maintain a small family of open-source Obsidian plugins. What drives me: shipping things that are useful, and removing the tedious work rather than piling on features.",
    skills_label: "Skills", skills_title: "What I do",
    skills_desc: "A product-minded full-stack profile, with real hands-on AI integration.",
    sk1_name: "Backend & full-stack", sk1_desc: "Robust APIs, authentication, clean architecture. From prototype to production.",
    sk2_name: "Frontend", sk2_desc: "Responsive, polished interfaces — from the component to the landing page that converts.",
    sk3_name: "AI integration", sk3_desc: "Wiring a language model into a product, with human review where it matters.",
    sk4_name: "Tools & open source", sk4_desc: "Tools other developers install: Obsidian plugins and Claude skills.",
    proj_label: "Projects", proj_title: "What I've built",
    proj_desc: "Real projects, live or open source. No mockups, no filler.",
    p_stella_type: "Personal project · AI",
    p_stella_desc: "Full-stack support assistant: hybrid NLP, Google Gemini integration, real-time WebSocket messaging and JWT auth.",
    p_avisio_type: "SaaS product · Frontend",
    p_avisio_desc: "A SaaS that helps restaurants and shops collect Google reviews automatically. I designed and built the frontend: landing, sign-up flow, pricing.",
    link_live: "Live site", kind_obsidian: "Obsidian plugin", kind_skill: "Claude skill",
    p_faceless_desc: "An Obsidian home page styled like a sci-fi HUD: checkpoints, idle projects, notes to revisit, deadlines and a weekly review.",
    p_galaxie_desc: "A colorful 3D view of your Obsidian vault, one color per top-level folder. See your knowledge base as a galaxy.",
    p_mentor_desc: "Guided lessons, quizzes and spaced repetition from your own notes, powered by Claude Code. Learn from your vault.",
    p_fs_desc: "A Claude skill that gives an interface a signature and refuses AI-generated design patterns. A tool other developers install.",
    contact_label: "Contact", contact_title: "Let's talk",
    contact_desc: "An internship, a project, a question? Email is easiest.",
    ci_email: "Email", ci_phone: "Phone", ci_location: "Location",
    avail_text: "Open to internships and freelance work. I reply by email.",
    form_name: "Full name", form_name_ph: "Your name",
    form_email: "Email", form_email_ph: "you@email.com",
    form_subject: "Subject", form_subject_ph: "What's it about?",
    form_message: "Message", form_message_ph: "Describe your project or opportunity…",
    form_send: "Send",
    form_success: "Message sent. I'll get back to you soon.",
    form_error: "Something went wrong. Email me directly at fassinouandre@gmail.com"
  };

  var ERRORS = {
    fr: { required: "Ce champ est requis.", email: "Email invalide." },
    en: { required: "This field is required.", email: "Invalid email." }
  };

  var FR = {};            // capturé depuis le DOM au chargement
  var currentLang = "fr";

  var txtEls = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var phEls = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-ph]"));

  txtEls.forEach(function (el) { FR[el.getAttribute("data-i18n")] = el.innerHTML; });
  phEls.forEach(function (el) { FR["ph_" + el.getAttribute("data-i18n-ph")] = el.getAttribute("placeholder"); });

  function applyLang(lang) {
    currentLang = lang;
    var dict = lang === "en" ? EN : FR;
    txtEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = lang === "en" ? EN[k] : FR[k];
      if (v != null) el.innerHTML = v;
    });
    phEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      var v = lang === "en" ? EN[k] : FR["ph_" + k];
      if (v != null) el.setAttribute("placeholder", v);
    });
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  var saved = "fr";
  try { saved = localStorage.getItem("lang") || "fr"; } catch (e) {}
  if (saved === "en") applyLang("en");

  /* ---------- Nav mobile ---------- */
  var drawer = document.getElementById("mobile-drawer");
  var openBtn = document.getElementById("nav-open");
  var closeBtn = document.getElementById("mobile-close");
  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Formulaire ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var fields = [
      { id: "c-name", err: "err-name", required: true },
      { id: "c-email", err: "err-email", required: true, email: true },
      { id: "c-message", err: "err-message", required: true }
    ];
    var success = document.getElementById("form-success");
    var neterror = document.getElementById("form-neterror");
    var submitBtn = document.getElementById("form-submit");

    function clearErrors() {
      fields.forEach(function (f) { document.getElementById(f.err).textContent = ""; });
      neterror.style.display = "none";
    }
    function validate() {
      var ok = true;
      var E = ERRORS[currentLang] || ERRORS.fr;
      fields.forEach(function (f) {
        var el = document.getElementById(f.id);
        var errEl = document.getElementById(f.err);
        var val = (el.value || "").trim();
        errEl.textContent = "";
        if (f.required && !val) { errEl.textContent = E.required; ok = false; return; }
        if (f.email && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { errEl.textContent = E.email; ok = false; }
      });
      return ok;
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      clearErrors();
      if (!validate()) return;

      var label = document.getElementById("btn-label");
      var prev = label.textContent;
      label.textContent = currentLang === "en" ? "Sending…" : "Envoi…";
      submitBtn.disabled = true;

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            success.style.display = "flex";
            setTimeout(function () { success.style.display = "none"; }, 6000);
          } else {
            neterror.style.display = "flex";
          }
        })
        .catch(function () { neterror.style.display = "flex"; })
        .finally(function () {
          label.textContent = prev;
          submitBtn.disabled = false;
        });
    });
  }
})();
