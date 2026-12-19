revealAt("[data-lift]");
revealAt("[data-wipe]", [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }]);
document.querySelectorAll("details").forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open) animateIn(d.querySelector("p"), lift, 300);
  }),
);
