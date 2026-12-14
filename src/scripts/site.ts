// Small page behaviours. Everything works without this script; it only adds comfort.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu (<details>): close after choosing an anchor, on Escape and on a click outside.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest(".menu__panel a")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
}

// «сьогодні» in the clinic's time zone (Europe/Kyiv): 1 = Monday … 7 = Sunday.
const WEEK: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
let today = 0;
try {
  today = WEEK[new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Kyiv" }).format(new Date())] ?? 0;
} catch {
  today = ((new Date().getDay() + 6) % 7) + 1;
}
if (today) {
  document.querySelectorAll<HTMLTableRowElement>("[data-today-table] tr[data-day]").forEach((row) => {
    if (Number(row.dataset.day) === today) {
      row.classList.add("is-today");
      row.querySelector<HTMLElement>(".hours__today")?.removeAttribute("hidden");
    }
  });
  document.querySelectorAll<HTMLElement>(".contacts__hours li[data-from]").forEach((li) => {
    if (today >= Number(li.dataset.from) && today <= Number(li.dataset.to)) {
      li.querySelector<HTMLElement>(".contacts__today")?.removeAttribute("hidden");
    }
  });
}

// «Ви тут»: after an anchor jump the door plate of the target section is marked for a moment.
const markHere = (id: string) => {
  const plate = document.getElementById(id)?.querySelector<HTMLElement>(".plate");
  if (!plate) return;
  const sign = plate.querySelector(".plate__sign");
  sign?.classList.add("is-visible");
  plate.classList.remove("is-here");
  void plate.offsetWidth; // restart the animation
  plate.classList.add("is-here");
  window.setTimeout(() => plate.classList.remove("is-here"), reduce ? 1000 : 1500);
};
document.addEventListener("click", (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = a?.getAttribute("href")?.slice(1);
  if (id) window.setTimeout(() => markHere(id), reduce ? 0 : 450);
});
if (location.hash) markHere(location.hash.slice(1));

// Mobile call bar: shown after the hero has left the screen.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("is-shown", !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }).observe(hero);
} else if (bar) {
  bar.classList.add("is-shown");
}
