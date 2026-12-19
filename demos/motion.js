// Motion for the project pages and the portfolio. Keep all content available without JS.
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const easeOut = "cubic-bezier(.2,.82,.2,1)";
const animateIn = (node, frames, ms = 640, delay = 0) => {
  if (!node || motionPreference.matches) return;
  return node.animate(frames, { duration: ms, easing: easeOut, delay, fill: "backwards" });
};
const lift = [
  { opacity: 0, transform: "translateY(32px)" },
  { opacity: 1, transform: "none" },
];
const unveil = [
  { clipPath: "inset(0 0 100% 0 round 24px)", transform: "translateY(20px)" },
  { clipPath: "inset(0 0 0 0 round 0px)", transform: "none" },
];
function revealAt(selector, selectorFrames = lift) {
  const batch = new IntersectionObserver(
    (entries) => {
      let i = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        batch.unobserve(entry.target);
        if (entry.boundingClientRect.top > 0 && !entry.target.matches(":focus-within,:target"))
          animateIn(entry.target, selectorFrames, 720, Math.min(i++, 3) * 75);
      }
    },
    { rootMargin: "0px 0px -2% 0px" },
  );
  document.querySelectorAll(selector).forEach((el) => batch.observe(el));
}
if (!motionPreference.matches) {
  if (document.body.id !== "top") {
    revealAt(".offers article,#pick,.picker,.room-list,.report,#booking h2,.pair section");
    revealAt(".tour", unveil);
    const art = document.querySelector(".hero figure img:not(.cycle img),.hero>img");
    if (art && !location.hash)
      animateIn(art, [{ clipPath: "inset(0 0 65% 0)" }, { clipPath: "inset(0 0 0% 0)" }], 680);
    if (!location.hash) animateIn(document.querySelector(".hero .copy,main>h1,header>h1"), lift, 600, 60);
  }
}
addEventListener("pageshow", () =>
  requestAnimationFrame(() => document.documentElement.classList.add("ready-for-scroll")),
);
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href^="../#"]'))
    link.setAttribute("href", "../index.html" + link.hash);
}
