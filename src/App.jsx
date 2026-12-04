import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { Reveal, ArrowUpRight, ArrowRight } from "./Reveal.jsx";
import { STR, LEAD, VALUES, CAPS, CASES, OTHERS } from "./content.js";

const SECTIONS = ["about", "work", "projects", "contact"];

export default function App() {
  const [lang, setLang] = useState("fr");
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  const lenisRef = useRef(null);
  const reduce = useReducedMotion();
  const t = STR[lang];

  // langue persistée
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "fr") setLang(saved);
    } catch (e) { /* ignore */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
  }, [lang]);

  // smooth scroll (Lenis), désactivé si reduced-motion
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null; };
  }, [reduce]);

  // bordure de nav + section active
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => { window.removeEventListener("scroll", onScroll); spy.disconnect(); };
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} scrolled={scrolled} active={active} go={go} />
      <main>
        <Hero t={t} lang={lang} reduce={reduce} />
        <About t={t} lang={lang} />
        <Work t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer />
    </>
  );
}

function Nav({ t, lang, setLang, scrolled, active, go }) {
  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="nav-in">
        <a className="brand" href="#home" onClick={(e) => go(e, "#home")}>Précieux Fassinou</a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#about" className={active === "about" ? "active" : ""} onClick={(e) => go(e, "#about")}>{t.nav_about}</a>
          <a href="#work" className={active === "work" ? "active" : ""} onClick={(e) => go(e, "#work")}>{t.nav_work}</a>
          <a href="#projects" className={active === "projects" ? "active" : ""} onClick={(e) => go(e, "#projects")}>{t.nav_projects}</a>
          <a href="#contact" className={active === "contact" ? "active" : ""} onClick={(e) => go(e, "#contact")}>{t.nav_contact}</a>
        </nav>
        <div className="nav-right">
          <div className="lang">
            <button className={lang === "fr" ? "active" : ""} onClick={() => setLang("fr")}>FR</button>
            <button className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <a className="nav-cv" href="/Precieux_Fassinou_CV_2026.pdf" download>{t.cv}</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ t, reduce }) {
  const base = reduce ? false : { opacity: 0, y: 18 };
  const show = { opacity: 1, y: 0 };
  const ease = [0.16, 1, 0.3, 1];
  return (
    <section id="home" className="hero">
      <motion.h1 className="hero-name" initial={base} animate={show} transition={{ duration: 0.8, ease }}>
        Précieux Fassinou
      </motion.h1>
      <motion.p className="hero-lead" initial={base} animate={show} transition={{ duration: 0.8, ease, delay: 0.12 }}>
        {t.pitch}
      </motion.p>
      <motion.p className="hero-sub" initial={base} animate={show} transition={{ duration: 0.8, ease, delay: 0.22 }}>
        {t.sub}
      </motion.p>
    </section>
  );
}

function About({ t, lang }) {
  const lead = LEAD[lang];
  return (
    <section id="about">
      <h2 className="vh">{t.about_head}</h2>
      <Reveal as="p" className="lead">
        {lead.pre}<span className="mk">{lead.em}</span>{lead.post}
      </Reveal>
      <Reveal as="p" className="body" delay={0.05}>{t.about_body}</Reveal>
      <Reveal as="ul" className="values" delay={0.1}>
        {VALUES[lang].map((v, i) => <li key={i}>{v}</li>)}
      </Reveal>
    </section>
  );
}

function Work({ t, lang }) {
  return (
    <section id="work">
      <Reveal as="h2" className="sec-h">{t.work_head}</Reveal>
      <div className="caps">
        {CAPS.map((c, i) => (
          <Reveal className="cap" key={i} delay={i * 0.04}>
            <div className="cap-name">{c.name[lang]}</div>
            <div>
              <p className="cap-desc">{c.desc[lang]}</p>
              <p className="cap-tech">{c.tech}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects({ t, lang }) {
  return (
    <section id="projects">
      <Reveal as="h2" className="sec-h">{t.proj_head}</Reveal>
      <div className="cases">
        {CASES.map((c) => (
          <Reveal as="article" className="case" key={c.name}>
            <div className="case-top">
              <h3 className="case-name">{c.name}</h3>
              <span className="case-year">{c.year[lang]}</span>
            </div>
            <p className="case-meta"><b>{t.m_role}</b> · {c.role[lang]}</p>
            <p>{c.p1[lang]}</p>
            <p>{c.p2[lang]}</p>
            <div className="case-tags">{c.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a className="case-link" href={c.link.href} target="_blank" rel="noopener">
              {c.link.label[lang]} <ArrowUpRight />
            </a>
            {c.shot && (
              <div className="case-shot"><img src={c.shot.src} alt={c.shot.alt[lang]} loading="lazy" /></div>
            )}
          </Reveal>
        ))}
      </div>

      <Reveal className="others">
        <p className="others-h">{t.others_h}</p>
        {OTHERS.map((o) => (
          <div className="other" key={o.name}>
            <div className="other-name">{o.name} <span className="k">{o.kind}</span></div>
            <p>{o.desc[lang]}</p>
            <a href={o.href} target="_blank" rel="noopener">GitHub <ArrowUpRight /></a>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

function Contact({ t, lang }) {
  return (
    <section id="contact">
      <Reveal as="h2" className="c-big">{t.c_big}<span className="mk">.</span></Reveal>
      <Reveal as="p" className="c-lead" delay={0.04}>{t.c_lead}</Reveal>
      <Reveal as="ul" className="c-info" delay={0.08}>
        <li><span className="k">{t.ci_mail}</span><span className="v"><a href="mailto:fassinouandre@gmail.com">fassinouandre@gmail.com</a></span></li>
        <li><span className="k">{t.ci_phone}</span><span className="v">+221 78 172 88 74</span></li>
        <li><span className="k">GitHub</span><span className="v"><a href="https://github.com/precieuxfassinou" target="_blank" rel="noopener">@precieuxfassinou</a></span></li>
      </Reveal>
      <Reveal delay={0.12}>
        <ContactForm t={t} lang={lang} />
      </Reveal>
    </section>
  );
}

function ContactForm({ t, lang }) {
  const [errs, setErrs] = useState({});
  const [status, setStatus] = useState(null); // "ok" | "ko" | null
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);

  const validate = (data) => {
    const e = {};
    if (!data.get("name").trim()) e.name = t.err_req;
    const email = data.get("email").trim();
    if (!email) e.email = t.err_req;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t.err_mail;
    if (!data.get("message").trim()) e.message = t.err_req;
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setStatus(null);
    const form = formRef.current;
    const data = new FormData(form);
    const e = validate(data);
    setErrs(e);
    if (Object.keys(e).length) return;
    setSending(true);
    try {
      const r = await fetch("https://formspree.io/f/xbdqavoq", {
        method: "POST", body: data, headers: { Accept: "application/json" },
      });
      if (r.ok) { form.reset(); setStatus("ok"); }
      else setStatus("ko");
    } catch (err) { setStatus("ko"); }
    finally { setSending(false); }
  };

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <div className="form-row">
        <div className="fg">
          <label htmlFor="c-name">{t.form_name}</label>
          <input id="c-name" name="name" type="text" autoComplete="name" />
          <span className="err">{errs.name || ""}</span>
        </div>
        <div className="fg">
          <label htmlFor="c-email">{t.form_email}</label>
          <input id="c-email" name="email" type="email" autoComplete="email" />
          <span className="err">{errs.email || ""}</span>
        </div>
      </div>
      <div className="fg">
        <label htmlFor="c-msg">{t.form_msg}</label>
        <textarea id="c-msg" name="message" rows={5} />
        <span className="err">{errs.message || ""}</span>
      </div>
      <button type="submit" className="btn-send" disabled={sending}>
        {sending ? t.form_sending : t.form_send} <ArrowRight />
      </button>
      {status === "ok" && <div className="msg ok">{t.form_ok}</div>}
      {status === "ko" && <div className="msg ko">{t.form_ko}</div>}
    </form>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <span>© 2026 Précieux Fassinou</span>
      <span><a href="https://github.com/precieuxfassinou" target="_blank" rel="noopener">github.com/precieuxfassinou</a></span>
    </footer>
  );
}
