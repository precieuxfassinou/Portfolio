/* Portfolio — Précieux Fassinou. i18n FR/EN · scroll-spy · reveal · formulaire. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var EN = {
    pitch: "I build products and tools that other people use.",
    sub: "Full-stack and AI integration to ship a live product.",
    nav_about: "Approach", nav_work: "Skills", nav_projects: "Projects", nav_contact: "Contact", cv: "CV",

    about_head: "Approach",
    about_lead: "I turn an idea into a <span class=\"mk\">live product</span>. And I wire AI in where it saves time.",
    about_body: "I work across the whole stack, from the API to the interface, and I carry the project through: designed, coded, tested, shipped. Alongside product work, I maintain open-source tools other developers install.",
    v1: "I ship live, not in mockups.",
    v2: "AI where it helps, with a human safeguard.",
    v3: "The whole project run solo, through to launch.",
    v4: "Clear, asynchronous communication, by email.",

    work_head: "Skills",
    c1_n: "Backend & full-stack", c1_d: "APIs, authentication, clean architecture. From prototype to production.",
    c2_n: "Frontend", c2_d: "Responsive, polished interfaces, from the component to the landing page that converts.",
    c3_n: "AI integration", c3_d: "Wiring a language model into a product, with human review where it matters.",
    c4_n: "Tools & open source", c4_d: "Tools other developers install: Obsidian plugins and Claude skills.",

    proj_head: "Projects",
    m_role: "Role",
    link_live: "Live site",

    av_role: "Solo, product & full-stack",
    av_p1: "Independent restaurants and hotels live by their Google rating, but chasing each customer by hand doesn't scale. Avisio automates the review request at the right moment. I built the whole product: design, frontend, sign-up flow, and the compliance work needed to sell across Europe.",
    av_p2: "The hard part wasn't the code but compliance: billing a subscription across several countries while staying right on VAT and GDPR. I chose a merchant of record to carry multi-country tax, and built the follow-ups on a compliant base. The site is live at getavisio.com, the product in launch phase.",

    st_year: "Support chatbot · 2026", st_role: "Solo, full-stack",
    st_p1: "Customer support that answers immediately, without hiring. Stella is a support chatbot I built in full, from the API to the interface, with an admin area to follow conversations.",
    st_p2: "A language model sits behind a custom API, with real-time messaging and authentication. Deployed on Vercel.",

    fc_year: "Obsidian plugin · 2026", fc_role: "Author, open source",
    fc_p1: "Turning Obsidian into a cockpit. faceless replaces the home page with a sci-fi HUD (morning briefing, idle projects, notes to revisit, deadlines), and it talks: the briefing is read aloud and you can ask the vault questions.",
    fc_p2: "Key choice: no API key in the vault. The AI goes through Claude and scheduled tasks rather than a key stored in clear text, so anyone can install it without exposing their credentials. Open source on GitHub.",

    others_h: "Other open-source tools",
    ot_galaxie: "A 3D view of the vault, one color per top-level folder.",
    ot_mentor: "Guided lessons and quizzes built from your own notes, with Claude Code.",
    ot_fs: "A Claude skill that gives an interface a signature and refuses AI design patterns.",

    contact_head: "Contact",
    c_big: "Let's talk", c_lead: "An internship, a project, a question? Email is easiest.",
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

  /* Reveal */
  var rv = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add("in"); }); }

  /* Bordure de nav au défilement */
  var navEl = document.getElementById("nav");
  if (navEl) {
    window.addEventListener("scroll", function () {
      navEl.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  /* Scroll-spy : nav active */
  var navLinks = [].slice.call(document.querySelectorAll(".nav-links a"));
  var secs = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && secs.length) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = "#" + e.target.id;
        navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    secs.forEach(function (s) { spy.observe(s); });
  }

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
