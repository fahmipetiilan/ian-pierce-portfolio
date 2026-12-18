/* ==========================================================
   Ian Pierce Pactol — E-Portfolio · shared behaviour
   Uses GSAP + ScrollTrigger + Lenis when available; every
   effect degrades to plain, visible content without them.
   ========================================================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || "home";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- Site map: the teacher's required sections ---------- */
  const SECTIONS = [
    ["Home", "index.html#top"],
    ["CV", "index.html#cv"],
    ["Course Description", "index.html#course"],
    ["CLO / PLO", "index.html#clo-plo"],
    ["Clinical Duty", "index.html#clinical-duty"],
    ["Documentation", "documentation.html#days"],
    ["DTR", "documentation.html#dtr"],
    ["Clinical Duty Site", "documentation.html#site"],
    ["Concept Report", "report.html#concept"],
    ["Narrative Report", "report.html#narrative"],
    ["Implication Writing", "report.html#implication"],
    ["SDG Proposal", "report.html#sdg"],
    ["Acknowledgment", "report.html#acknowledgement"],
  ];
  const MORE = [
    ["MSU-IIT Mission & Vision", "index.html#msu-iit"],
    ["Barangay Health Center", "report.html#bhc"],
    ["Community-wide Health Campaign", "report.html#campaign"],
    ["First Aid & Basic Life Support", "report.html#first-aid"],
  ];
  const DOWNLOADS = [
    ["Curriculum Vitae (PDF)", "assets/pdf/Ian-Pierce-Pactol-CV.pdf"],
    ["Concept Report (PDF)", "assets/pdf/Concept-Report-Narrative-Implication.pdf"],
    ["SDG Proposal (PDF)", "assets/pdf/SDG-Proposal-Fit-for-Life.pdf"],
    ["PED-Sharing Topic Report (PDF)", "assets/pdf/Environmental-Health-Inequality-Report.pdf"],
  ];
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Chrome: header, menu, footer, widgets ---------- */
  const current = { home: "index.html", documentation: "documentation.html", report: "report.html" }[page];
  const header = `
  <header class="site-header" id="site-header">
    <a class="brand" href="index.html#top" aria-label="Home">
      <span class="brand-badge">IAN<i>.</i></span>
      <span class="brand-text">Ian Pierce Pactol<small>BPE 117 & BPE 118 E-Portfolio</small></span>
    </a>
    <nav class="top-nav" aria-label="Pages">
      <a href="index.html" ${current === "index.html" ? 'aria-current="page"' : ""}>Home</a>
      <a href="documentation.html" ${current === "documentation.html" ? 'aria-current="page"' : ""}>Documentation</a>
      <a href="report.html" ${current === "report.html" ? 'aria-current="page"' : ""}>Report</a>
    </nav>
    <button class="menu-btn" id="menu-open" aria-expanded="false" aria-controls="menu">Menu <span class="bars" aria-hidden="true"></span></button>
  </header>
  <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Site menu">
    <div class="menu-visual">
      <img src="assets/img/clinic/IMG_6233.jpg" alt="" loading="lazy">
      <div class="mv-text">
        <div class="display">Learn.<br>Serve.<br>Grow<span class="dot">.</span></div>
        <p>BPE 117 & BPE 118 · Coordinated School Health Program. Mindanao State University – Iligan Institute of Technology.</p>
      </div>
    </div>
    <div class="menu-panel">
      <button class="menu-close" id="menu-close">Close <span aria-hidden="true">✕</span></button>
      <div class="menu-cols">
        <div>
          <p class="menu-label">Portfolio</p>
          <ul class="menu-links">
            ${SECTIONS.map(([t, h], i) => `<li><a href="${h}" style="transition-delay:${0.15 + i * 0.035}s"><small>${pad(i + 1)}</small>${t}<span class="dot">.</span></a></li>`).join("")}
          </ul>
        </div>
        <div class="menu-side">
          <div class="group">
            <p class="menu-label">Also inside</p>
            ${MORE.map(([t, h]) => `<a href="${h}">${t} ↗</a>`).join("")}
          </div>
          <div class="group">
            <p class="menu-label">Downloads</p>
            ${DOWNLOADS.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t} ↓</a>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </div>`;

  const footer = `
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div>
          <h5>E-Portfolio</h5>
          <p class="display h-m">Ian Pierce G. Pactol<span class="dot">.</span></p>
          <p class="muted" style="margin-top:.8rem">Bachelor of Physical Education · MSU-IIT College of Education, Department of Physical Education</p>
        </div>
        <div>
          <h5>Pages</h5>
          <a href="index.html">Home</a>
          <a href="documentation.html">Documentation</a>
          <a href="report.html">Report</a>
        </div>
        <div>
          <h5>Downloads</h5>
          ${DOWNLOADS.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t.replace(" (PDF)", "")}</a>`).join("")}
        </div>
      </div>
      <div class="footer-bottom"><span>© 2026 Ian Pierce Pactol</span><span>BPE 117 & BPE 118 · Coordinated School Health Program</span></div>
    </div>
  </footer>`;

  const widgets = `
  <button class="to-top" id="to-top" aria-label="Back to top">↑<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28"/></svg></button>
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
    <img alt="">
    <button class="lb-btn lb-close" aria-label="Close">✕</button>
    <button class="lb-btn lb-prev" aria-label="Previous">←</button>
    <button class="lb-btn lb-next" aria-label="Next">→</button>
    <div class="lb-caption"></div>
  </div>
  <div class="curtain" id="curtain"></div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer + widgets);

  /* ---------- Smooth scroll ---------- */
  // Always open a page at the top (or at its #section), never a stale position.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!location.hash) scrollTo(0, 0);

  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.ippLenis = lenis;
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollToEl = (target, immediate = false) => {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: el.id === "top" ? 0 : -70, immediate });
    else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  };

  /* ---------- Menu ---------- */
  const menu = $("#menu"), openBtn = $("#menu-open"), closeBtn = $("#menu-close");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    openBtn.setAttribute("aria-expanded", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (lenis) open ? lenis.stop() : lenis.start();
    if (open) closeBtn.focus();
  };
  openBtn.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });

  /* ---------- Links: same-page anchors + page transitions ---------- */
  const curtain = $("#curtain");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.getAttribute("href"), location.href);
    if (url.origin !== location.origin || /\.pdf$/i.test(url.pathname)) return;
    const samePage = url.pathname.replace(/\/$/, "/index.html") === location.pathname.replace(/\/$/, "/index.html");
    if (samePage) {
      e.preventDefault();
      if (menu.classList.contains("open")) setMenu(false);
      const target = url.hash ? $(url.hash) : $("#top");
      setTimeout(() => scrollToEl(target || document.body), menu.classList.contains("open") ? 0 : 50);
      history.replaceState(null, "", url.hash || location.pathname);
      return;
    }
    e.preventDefault();
    sessionStorage.setItem("ipp-transition", "1");
    if (hasGSAP && !reduce) {
      gsap.to(curtain, { scaleY: 1, transformOrigin: "bottom", duration: 0.6, ease: "expo.inOut", onComplete: () => (location.href = url.href) });
    } else location.href = url.href;
  });
  addEventListener("pageshow", (e) => { if (e.persisted && hasGSAP) gsap.set(curtain, { scaleY: 0 }); });

  /* ---------- Header state + back-to-top ---------- */
  const hdr = $("#site-header"), toTop = $("#to-top"), ring = $("#to-top circle");
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle("scrolled", y > 40);
    hdr.classList.toggle("hide", y > lastY && y > 400 && !menu.classList.contains("open"));
    lastY = y;
    toTop.classList.toggle("show", y > innerHeight * 0.8);
    ring.style.setProperty("--progress", 176 - (176 * y) / Math.max(max, 1));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => (lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: "smooth" })));

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $(".lb-caption", lb);
  let group = [], idx = 0;
  const show = (i) => {
    idx = (i + group.length) % group.length;
    const el = group[idx];
    lbImg.src = el.dataset.full || $("img", el)?.src || "";
    lbImg.alt = $("img", el)?.alt || "";
    lbCap.innerHTML = `<b>${pad(idx + 1)} / ${pad(group.length)}</b> &nbsp; ${el.dataset.caption || ""}`;
    $(".lb-prev", lb).style.display = $(".lb-next", lb).style.display = group.length > 1 ? "" : "none";
  };
  const openLb = (el) => {
    group = $$(`[data-lb="${el.dataset.lb}"]`);
    show(group.indexOf(el));
    lb.classList.add("open");
    lenis && lenis.stop();
  };
  const closeLb = () => { lb.classList.remove("open"); lenis && lenis.start(); };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-lb]");
    if (el) { e.preventDefault(); openLb(el); }
  });
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
  });
  $$("[data-lb]").forEach((el) => {
    if (el.closest("[hidden]")) return; // gallery sources, not clickable themselves
    el.setAttribute("role", "button"); el.tabIndex = 0;
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") openLb(el); });
  });

  // "View full file" buttons open the original pages of a document
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-gallery]");
    if (!b) return;
    const items = $$(`[data-lb="${b.dataset.gallery}"]`);
    if (items.length) openLb(items[Math.min(+(b.dataset.start || 0), items.length - 1)]);
  });

  /* ---------- Tabs ---------- */
  $$("[data-tabs]").forEach((wrap) => {
    const tabs = $$('[role="tab"]', wrap), ink = $(".tab-ink", wrap);
    const moveInk = (t) => { ink.style.left = t.offsetLeft + "px"; ink.style.width = t.offsetWidth + "px"; };
    const select = (t, focus) => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
        $("#" + x.getAttribute("aria-controls")).hidden = !on;
      });
      moveInk(t);
      const l = t.parentElement; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: t.offsetLeft - 16, behavior: "smooth" });
      if (focus) t.focus();
      window.ScrollTrigger && ScrollTrigger.refresh();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    const init = () => moveInk(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
    init(); addEventListener("resize", init); document.fonts && document.fonts.ready.then(init);
  });

  /* ---------- Skill meters fill when seen ---------- */
  const meterIO = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); meterIO.unobserve(en.target); } }), { threshold: 0.4 });
  $$("[data-meters]").forEach((m) => meterIO.observe(m));

  /* ---------- Without GSAP: simple reveal ---------- */
  if (!hasGSAP || reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.style.transition = "opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)";
      en.target.style.opacity = 1; en.target.style.transform = "none";
      $$(".mask > span", en.target).forEach((s) => { s.style.transition = "transform .9s cubic-bezier(.22,1,.36,1)"; s.style.transform = "none"; });
      if (en.target.classList.contains("ph")) en.target.classList.add("in-view");
      io.unobserve(en.target);
    }), { threshold: 0.12 });
    $$(".reveal, .mask, .ph").forEach((el) => io.observe(el));
    $$(".mask").forEach((m) => io.observe(m));
    $(".loader")?.remove();
    if (location.hash) setTimeout(() => scrollToEl(location.hash, true), 50);
    return;
  }

  /* ==========================================================
     GSAP motion
     ========================================================== */
  gsap.registerPlugin(ScrollTrigger);
  const ease = "expo.out";

  const intro = gsap.timeline({ paused: true });

  // Loader (first visit in a session) or curtain reveal (between pages)
  const loader = $(".loader");
  const fromTransition = sessionStorage.getItem("ipp-transition") === "1";
  sessionStorage.removeItem("ipp-transition");
  const seen = sessionStorage.getItem("ipp-seen") === "1";

  const start = () => {
    intro.play();
    ScrollTrigger.refresh();
    if (location.hash) requestAnimationFrame(() => scrollToEl(location.hash, true));
  };

  if (fromTransition) {
    loader?.remove();
    gsap.set(curtain, { scaleY: 1 });
    gsap.to(curtain, { scaleY: 0, transformOrigin: "top", duration: 0.8, ease: "expo.inOut", delay: 0.05, onStart: start });
  } else if (loader && !seen) {
    sessionStorage.setItem("ipp-seen", "1");
    const num = $(".count b", loader), bar = $(".bar", loader), o = { v: 0 };
    lenis && lenis.stop();
    gsap.timeline()
      .to(o, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => { num.textContent = Math.round(o.v); bar.style.width = o.v + "%"; } })
      .to(loader, { yPercent: -100, duration: 0.9, ease: "expo.inOut" })
      .add(() => { loader.remove(); lenis && lenis.start(); start(); }, "-=0.35");
  } else {
    loader?.remove();
    start();
  }

  // Header entrance
  intro.from(".site-header > *", { y: -30, opacity: 0, duration: 1, ease, stagger: 0.08 }, 0);

  // Masked headline lines
  $$(".mask").forEach((m) => {
    const spans = $$(":scope > span", m);
    if (m.closest("[data-intro]")) {
      intro.to(spans, { yPercent: 0, y: 0, duration: 1.3, ease, stagger: 0.09 }, 0.1);
    } else {
      gsap.to(spans, { y: 0, duration: 1.2, ease, stagger: 0.09, scrollTrigger: { trigger: m, start: "top 88%" } });
    }
  });

  // Generic fade-up reveals, batched for stagger
  ScrollTrigger.batch(".reveal:not([data-intro] .reveal)", {
    start: "top 88%",
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.09, overwrite: true }),
  });
  intro.to("[data-intro] .reveal", { opacity: 1, y: 0, duration: 1.1, ease, stagger: 0.08 }, 0.35);

  // Lines drawing in
  $$(".rule").forEach((r) => gsap.from(r, { scaleX: 0, duration: 1.4, ease, scrollTrigger: { trigger: r, start: "top 92%" } }));

  // Photos: colour up when centred + inner parallax
  $$(".ph").forEach((ph) => {
    ScrollTrigger.create({ trigger: ph, start: "top 70%", end: "bottom 30%", toggleClass: "in-view" });
    const img = $("img", ph);
    if (img) gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Generic parallax
  $$("[data-speed]").forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.to(el, { yPercent: s * -100, ease: "none", scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Course rows / value rows: highlight the one in the middle of the screen
  $$(".course-row").forEach((row) => ScrollTrigger.create({ trigger: row, start: "top 60%", end: "bottom 40%", toggleClass: "active" }));

  // Big outlined numbers drift
  $$(".doc-num").forEach((n) => gsap.from(n, { xPercent: -12, opacity: 0, duration: 1.4, ease, scrollTrigger: { trigger: n, start: "top 85%" } }));

  // CV sheet tilt
  const sheet = $(".cv-paper .sheet");
  if (sheet && matchMedia("(hover: hover)").matches) {
    const wrap = sheet.parentElement;
    wrap.addEventListener("mousemove", (e) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(sheet, { rotateY: x * 10, rotateX: -y * 10, duration: 0.6, ease: "power2.out" });
    });
    wrap.addEventListener("mouseleave", () => gsap.to(sheet, { rotateY: 0, rotateX: 0, duration: 0.9, ease }));
  }

  // CTA floaters drift
  $$(".cta .floaters img").forEach((img, i) => {
    gsap.to(img, { y: (i % 2 ? -1 : 1) * 60, x: (i % 3 - 1) * 30, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Footer giant text slides
  gsap.from(".footer-big", { xPercent: 8, ease: "none", scrollTrigger: { trigger: ".site-footer", start: "top bottom", end: "bottom bottom", scrub: true } });

  /* ---------- Home hero: pinned, photo grows to full screen ---------- */
  const hero = $(".hero");
  if (hero) {
    const media = $(".hero-media", hero), img = $("img", media);
    intro.from(media, { clipPath: "inset(100% 0 0 0)", duration: 1.5, ease: "expo.inOut" }, 0)
         .from(img, { scale: 1.4, duration: 1.8, ease }, 0)
         .from(".hero-title .word", { yPercent: 110, opacity: 0, duration: 1.3, ease, stagger: 0.12 }, 0.35)
         .from(".hero-sub, .hero-meta > *", { opacity: 0, y: 20, duration: 1, ease, stagger: 0.1 }, 0.7);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 0px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: hero, start: "top top", end: "+=180%", scrub: 1, pin: true, anticipatePin: 1 },
      });
      tl.to(media, { width: "100vw", height: "100vh", ease: "none" }, 0)
        .to(img, { filter: "grayscale(0) brightness(0.72)", objectPosition: "center 25%", ease: "none" }, 0)
        .to(media, { "--shade": 1, ease: "none" }, 0)
        .to(".hero-title h1", { scale: 1.12, letterSpacing: "0.04em", ease: "none" }, 0)
        .to(".hero-sub", { opacity: 0, y: -40, ease: "none" }, 0)
        .to(".hero-meta", { opacity: 0, ease: "none" }, 0.1)
        .to(".hero-title h1", { opacity: 0, y: -60, ease: "none" }, 0.65);
    });
  }

  /* ---------- Documentation hero collage drift ---------- */
  $$(".float-collage figure").forEach((f, i) => {
    intro.from(f, { opacity: 0, y: 80, scale: 0.9, duration: 1.4, ease }, 0.2 + i * 0.08);
    gsap.to(f, { yPercent: (i % 2 ? -1 : -0.5) * (40 + i * 12), ease: "none", scrollTrigger: { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: true } });
  });
  $$(".page-hero .bg img").forEach((img) => {
    intro.to(img, { scale: 1, duration: 2.2, ease }, 0);
    gsap.to(img, { yPercent: 15, ease: "none", scrollTrigger: { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: true } });
  });

  /* ---------- Horizontal page rail (report) ---------- */
  const mmRail = gsap.matchMedia();
  mmRail.add("(min-width: 861px)", () => {
    $$(".rail-stage").forEach((stage) => {
      const rail = $(".rail", stage), bar = $(".rail-progress i", stage);
      const dist = () => Math.max(0, rail.scrollWidth - innerWidth);
      gsap.to(rail, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: stage, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => bar && gsap.set(bar, { scaleX: st.progress }),
        },
      });
    });
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
