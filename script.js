(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Nav border on scroll
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Cursor-follow glow on buttons and cards
  document.querySelectorAll(".glow-btn, .card, .project, .oss-card").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Build the 30-node grid (10 survive)
  const nodes = document.querySelector(".nodes");
  if (nodes) {
    for (let i = 0; i < 30; i++) nodes.appendChild(document.createElement("span"));
  }
  const shrinkCluster = () => {
    const cells = [...nodes.children];
    cells.forEach((c, i) => {
      setTimeout(() => c.classList.add(i < 10 ? "on" : "off"), reduced ? 0 : 400 + i * 45);
    });
  };

  // Count-up numbers
  const countUp = (el) => {
    const target = Number(el.dataset.count);
    const fmt = (n) => n.toLocaleString("en-US");
    if (reduced) { el.textContent = fmt(target); return; }
    const dur = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("in");
        el.querySelectorAll("[data-count]").forEach(countUp);
        if (el.classList.contains("card-tall") && nodes) shrinkCluster();
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  // Stagger siblings slightly
  document.querySelectorAll(".reveal").forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 70}ms`;
    io.observe(el);
  });

  // Copy email
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Copied ✓";
      } catch {
        btn.textContent = btn.dataset.copy;
      }
      setTimeout(() => (btn.textContent = original), 1800);
    });
  });
})();
