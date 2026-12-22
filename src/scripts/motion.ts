// Animation only: the design stands on its own without this file.
// Skipped entirely in calm mode (system "reduce motion" or the pause button in the header).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const root = document.documentElement;
const calm = root.classList.contains("calm");
const has = (s: string) => !!document.querySelector(s);
const all = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));

document.getElementById("motion-btn")?.addEventListener("click", () => {
  try { localStorage.setItem("fr-motion", calm ? "on" : "off"); } catch {}
  location.reload();
});

/* ---------- home: the hero is assembled like a collage ---------- */
function hero() {
  if (!has(".hero")) return;
  const split = SplitText.create(".hero-copy h1", { type: "words,chars" });
  const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.6 } });
  tl.from(".hero .stamp-label", { scale: 2.4, rotation: -16, opacity: 0, duration: 0.4, ease: "power4.in" }, 0)
    .from(split.chars, { yPercent: 45, scale: 1.5, rotation: () => gsap.utils.random(-14, 14), opacity: 0, duration: 0.45, stagger: 0.022, ease: "back.out(2)" }, 0.15)
    .from(".hero .lede, .hero .spec", { y: 26, opacity: 0, stagger: 0.12 }, 0.75)
    .from(".hero .cta .btn", { y: 40, opacity: 0, stagger: 0.12, ease: "back.out(2)", clearProps: "all" }, 0.85)
    .from(".collage .card", { y: -160, rotation: 12, opacity: 0, duration: 0.8, ease: "back.out(1.4)" }, 0.2)
    .from(".collage .tape", { scale: 2.2, opacity: 0, duration: 0.25, stagger: 0.18, ease: "power4.in" }, 0.85)
    .from(".collage .band", { drawSVG: "0%", duration: 0.9, ease: "power2.inOut" }, 1.05)
    .from(".collage .bow", { scale: 0, rotation: -40, svgOrigin: "150 452", duration: 1, ease: "elastic.out(1, 0.45)" }, 1.75)
    .from(".gem-pos", { scale: 0, rotation: -240, duration: 0.8, ease: "back.out(2)" }, 1.9)
    .from(".scribble", { x: -34, opacity: 0 }, 2.2);

  // idle life
  gsap.to(".collage", { y: -10, duration: 2.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".collage .tail", { rotation: (i) => (i ? -7 : 7), transformOrigin: "50% 0%", duration: 1.8, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2.8 });
  gsap.to(".gem-pos svg", { rotation: 360, duration: 16, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
  gsap.to(".scribble", { x: 8, duration: 0.7, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 3.3 });

  // the collage leans toward the pointer
  if (matchMedia("(pointer: fine)").matches) {
    const layers = [{ el: ".collage .win", d: 8 }, { el: ".gem-pos", d: 40 }, { el: ".scribble + *", d: 0 }]
      .filter((l) => l.d && has(l.el))
      .map((l) => ({ d: l.d, x: gsap.quickTo(l.el, "x", { duration: 0.6 }), y: gsap.quickTo(l.el, "y", { duration: 0.6 }) }));
    const box = document.querySelector<HTMLElement>(".collage")!;
    gsap.set(box, { transformPerspective: 900 });
    const ry = gsap.quickTo(box, "rotationY", { duration: 0.6 }), rx = gsap.quickTo(box, "rotationX", { duration: 0.6 });
    addEventListener("pointermove", (e) => {
      if (scrollY > innerHeight) return;
      const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => { l.x(dx * l.d); l.y(dy * l.d); });
      ry(dx * 8); rx(-dy * 6);
    }, { passive: true });
  }
}

/* ---------- everything that arrives as you scroll ---------- */
// No `once: true`: a once-trigger that is already passed (reload or #link further down) removes itself
// while ScrollTrigger is still setting up and crashes it. The default already plays each entrance once.
const on = (trigger: Element | string, start = "top 82%") => ({ trigger, start });

function scrollAnims() {
  // checkerboard floor slides with the page
  all(".checker").forEach((c) => gsap.to(c, { backgroundPositionX: "+=336", ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: 0.4 } }));
  // headings
  all("main h2").forEach((h) => {
    const s = SplitText.create(h, { type: "words,chars" });
    gsap.from(s.chars, { yPercent: 60, rotation: () => gsap.utils.random(-12, 12), opacity: 0, duration: 0.5, stagger: 0.018, ease: "back.out(2)", scrollTrigger: on(h, "top 86%") });
  });
  all(".sec-label").forEach((l) => gsap.from(l, { clipPath: "inset(0 100% 0 0)", duration: 0.9, ease: "power2.inOut", clearProps: "clipPath", scrollTrigger: on(l, "top 90%") }));

  // the menu card
  all(".course").forEach((c) => {
    gsap.timeline({ scrollTrigger: on(c) })
      .from(c, { x: 90, rotation: 2, opacity: 0, duration: 0.6, ease: "back.out(1.4)" })
      .from(c.querySelector(".leader i"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.7, ease: "power2.inOut" }, 0.3);
  });
  // teacup: drops in, then steams
  if (has(".cup-wrap")) {
    gsap.from(".cup-wrap .cup", { y: 34, rotation: -14, duration: 1.2, ease: "elastic.out(1, 0.4)", scrollTrigger: on(".cup-wrap", "top 85%") });
    all<SVGPathElement>(".cup .steam").forEach((p, i) => {
      gsap.timeline({ repeat: -1, delay: i * 0.45 })
        .fromTo(p, { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 1.3, ease: "sine.inOut" })
        .to(p, { drawSVG: "100% 100%", duration: 1.3, ease: "sine.inOut" });
    });
  }

  // four steps
  all(".step").forEach((step, i) => {
    const dir = step.classList.contains("flip") ? -1 : 1;
    const tl = gsap.timeline({ scrollTrigger: on(step, "top 75%") })
      .from(step.querySelector(".num"), { scale: 2.6, rotation: -18, opacity: 0, duration: 0.45, ease: "power4.in" })
      .from(all(".step-text h3, .step-text p", step), { x: -44 * dir, opacity: 0, duration: 0.5, stagger: 0.12 }, 0.3)
      .from(step.querySelector(".fig"), { x: 110 * dir, y: 40, rotation: 7 * dir, opacity: 0, duration: 0.8, ease: "back.out(1.3)" }, 0.1);
    const twins = all<SVGGElement>(".twins > g", step);
    if (twins.length >= 2) tl.from(twins[0], { x: "-=70", duration: 0.9, ease: "back.out(1.6)" }, 0.5).from(twins[1], { x: "-=290", opacity: 0, duration: 1.1, ease: "power3.inOut" }, 0.9);
    // screenshots drift a little against the text
    const img = step.querySelector(".fig img");
    if (img) gsap.fromTo(img, { y: 22 }, { y: -22, ease: "none", scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  });
  if (has(".opening")) gsap.from(".opening", { scale: 0.85, opacity: 0, duration: 0.7, ease: "back.out(2)", scrollTrigger: on(".opening", "top 90%") });

  // gallery
  if (has("#gallery-root")) {
    gsap.from(".swatch", { y: 26, opacity: 0, duration: 0.4, stagger: 0.05, ease: "back.out(2.4)", clearProps: "all", scrollTrigger: on(".swatches", "top 85%") });
    gsap.from(".print", { y: 90, rotation: -3, opacity: 0, duration: 0.9, ease: "back.out(1.3)", scrollTrigger: on(".print") });
    all<HTMLButtonElement>(".swatch").forEach((b) => b.addEventListener("click", () => requestAnimationFrame(() => {
      gsap.fromTo(".shot.on", { clipPath: "inset(0 100% 0 0)", scale: 1.05 }, { clipPath: "inset(0 0% 0 0)", scale: 1, duration: 0.6, ease: "power3.inOut", overwrite: true });
      gsap.fromTo(".print", { rotation: -0.8 }, { rotation: 0, duration: 0.6, ease: "elastic.out(1.2, 0.3)", overwrite: "auto" });
    })));
  }

  // contents index and level table
  if (has(".entry")) {
    all(".entry").forEach((en) => gsap.timeline({ scrollTrigger: on(en, "top 90%") })
      .from(en, { y: 30, opacity: 0, duration: 0.45 })
      .from(en.querySelector(".lead"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.6, ease: "power2.inOut" }, 0.15)
      .from(en.querySelector("dd"), { scale: 1.6, opacity: 0, duration: 0.35, ease: "back.out(3)" }, 0.5));
    gsap.from(".levels tbody tr", { x: -50, opacity: 0, duration: 0.5, stagger: 0.12, ease: "power3.out", scrollTrigger: on(".table-wrap") });
    gsap.from(".cubes i", { scale: 0, rotation: -90, duration: 0.35, stagger: 0.02, delay: 0.4, ease: "back.out(3)", scrollTrigger: on(".table-wrap") });
  }

  // fine print, ticket, questions
  if (has(".fine-box")) {
    gsap.timeline({ scrollTrigger: on(".fine-box", "top 78%") })
      .from(".fine-box", { y: 70, rotation: -2.5, opacity: 0, duration: 0.7, ease: "back.out(1.4)" })
      .from(".fine-title", { scale: 2.4, rotation: -14, opacity: 0, duration: 0.3, ease: "power4.in" }, 0.45)
      .from(".fine-box li", { x: -36, opacity: 0, duration: 0.45, stagger: 0.14 }, 0.55);
  }
  if (has(".ticket")) {
    gsap.timeline({ scrollTrigger: on(".ticket", "top 75%") })
      .from(".ticket", { xPercent: -18, rotation: -5, opacity: 0, duration: 0.8, ease: "back.out(1.5)" })
      .from(".stub-r > *", { scale: 0, rotation: -180, duration: 0.6, stagger: 0.12, ease: "back.out(2)" }, 0.45)
      .from(".dl-list li", { x: -24, opacity: 0, duration: 0.4, stagger: 0.1 }, 0.55);
    gsap.to(".stub-r svg", { rotation: 360, duration: 18, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
  }
  if (has(".faq")) {
    gsap.from(".faq details", { y: 34, opacity: 0, duration: 0.45, stagger: 0.07, ease: "power3.out", scrollTrigger: on(".faq", "top 85%") });
    all<HTMLDetailsElement>(".faq details").forEach((d) => d.addEventListener("toggle", () => {
      if (d.open) gsap.from(d.querySelector("p"), { y: -14, opacity: 0, duration: 0.45, ease: "back.out(2)" });
      ScrollTrigger.refresh();
    }));
  }

  // other pages
  if (has(".tech-grid")) {
    gsap.from(".toc", { x: -60, opacity: 0, duration: 0.7, ease: "back.out(1.4)" });
    gsap.from(".doc .sec", { y: 30, opacity: 0, duration: 0.4, stagger: 0.05, delay: 0.2 });
    all<HTMLDetailsElement>("details.sec").forEach((d) => d.addEventListener("toggle", () => { if (d.open) gsap.from(d.querySelector(".sec-body"), { y: -12, opacity: 0, duration: 0.4 }); }));
    const h = SplitText.create(".tech-hero h1", { type: "words,chars" });
    gsap.from(h.chars, { yPercent: 50, rotation: () => gsap.utils.random(-12, 12), opacity: 0, stagger: 0.025, duration: 0.45, ease: "back.out(2)" });
  }
  if (has(".nf")) {
    gsap.from(".nf .num", { scale: 2.4, rotation: -14, opacity: 0, duration: 0.5, ease: "power4.in" });
    gsap.to(".nf div.cup", { rotation: -6, duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
  }

  gsap.from(".foot-col", { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, scrollTrigger: on(".foot-in", "top 88%") });
}

if (calm) root.classList.remove("anim-wait");
else {
  // Wait for the fonts so letters are split at their real size.
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    hero();
    scrollAnims();
    root.classList.remove("anim-wait");
    ScrollTrigger.refresh();
  });
  addEventListener("load", () => ScrollTrigger.refresh());
}
