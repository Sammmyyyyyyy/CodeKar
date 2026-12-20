// Keep content visible without JS. Play each reveal only on its first visit.
if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("entered");
            observer.unobserve(entry.target);
        }
    }, {threshold: 0.12});
    document.querySelectorAll(".feature, .insights, .guide li, .invitation").forEach(el => observer.observe(el));
}

const stage = document.querySelector(".hero");
const chip = document.querySelector(".chip");
const canTilt = matchMedia("(min-width:901px) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
stage.addEventListener("pointermove", event => {
    if (!canTilt.matches) return;
    const box = stage.getBoundingClientRect();
    const x = event.clientX / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    chip.style.setProperty("--rx", -10*y + "deg");
    chip.style.setProperty("--ry", 13*x + "deg");
    chip.style.setProperty("--dx", 15*x + "px");
    chip.style.setProperty("--dy", 14*y + "px");
});
stage.addEventListener("pointerleave", () => chip.removeAttribute("style"));
