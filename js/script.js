/* Site interactions: nav, hero slider, reveal, scroll-spy, lightbox */
lucide.createIcons();
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const nav = $("#nav"), topBtn = $("#top");
addEventListener("scroll", () => { nav.classList.toggle("s", scrollY > 10); topBtn.classList.toggle("show", scrollY > 600); }, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
const menu = $("#menu"), burger = $("#burger");
const setMenu = o => { menu.classList.toggle("open", o); burger.classList.toggle("x", o); burger.setAttribute("aria-expanded", o); };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
$$("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
// Hero slider: auto 5s, arrows, dots, pause on hover, swipe
(() => {
  const hero = $(".chakra-hero"), slides = $$(".chakra-slide"), dots = $$(".chakra-dots button");
  let i = 0, timer;
  const go = n => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("active", k === i)); dots.forEach((d, k) => d.classList.toggle("active", k === i)); };
  const start = () => { stop(); timer = setInterval(() => go(i + 1), 5000); }, stop = () => clearInterval(timer);
  $(".chakra-prev").onclick = () => { go(i - 1); start(); }; $(".chakra-next").onclick = () => { go(i + 1); start(); };
  dots.forEach((d, k) => d.onclick = () => { go(k); start(); });
  hero.addEventListener("mouseenter", stop); hero.addEventListener("mouseleave", start);
  let x0 = null;
  hero.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  hero.addEventListener("touchend", e => { if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); x0 = null; } start(); });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) start();
})();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));
const links = $$("#menu>a:not(.btn)"), spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.getAttribute("href")); s && spy.observe(s); });
// Missing images become a navy gradient placeholder (keeps layout intact)
$$("img").forEach(img => img.addEventListener("error", () => { img.removeAttribute("src"); img.classList.add("ph"); }));
// Gallery lightbox
const shots = $$(".g"), lb = $("#lb"), lbImg = $("img", lb); let cur = 0;
const show = i => { cur = (i + shots.length) % shots.length; const im = $("img", shots[cur]); lbImg.src = im.getAttribute("src") || ""; lbImg.alt = im.alt; lbImg.classList.toggle("ph", !im.getAttribute("src")); };
shots.forEach((b, i) => b.onclick = () => { show(i); lb.hidden = false; });
$("#lbX").onclick = () => lb.hidden = true; $("#lbP").onclick = () => show(cur - 1); $("#lbN").onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
