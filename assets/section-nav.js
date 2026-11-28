const navigation = document.querySelector(".main-nav");
const header = document.querySelector(".site-header");
const sections = Array.from(navigation.querySelectorAll('a[href*="#"]'), link => {
  const section = document.getElementById(link.hash.slice(1));
  return { link, section };
}).filter(({ section }) => section);

let requestedHash = location.hash;
let reachedTarget = false;
let updatePending = false;
let currentLink;

function currentSection() {
  const bottom = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const requested = sections.find(({ link }) => link.hash === requestedHash);
  if (requested) {
    // Several short sections can share the same reachable scroll position near the footer.
    const top = requested.section.getBoundingClientRect().top + scrollY;
    const margin = parseFloat(getComputedStyle(requested.section).scrollMarginTop);
    const landing = Math.max(0, Math.min(bottom, top - margin));
    if (Math.abs(scrollY - landing) <= 8) {
      reachedTarget = true;
      return requested;
    }
    if (reachedTarget) requestedHash = "";
  }
  if (bottom > 0 && scrollY >= bottom - 1) return sections[sections.length - 1];

  const readingLine = header.getBoundingClientRect().bottom + Math.min(100, innerHeight * 0.16);
  let active = sections[0];
  for (const entry of sections) {
    if (entry.section.getBoundingClientRect().top > readingLine) break;
    active = entry;
  }
  return active;
}

function update() {
  updatePending = false;
  const { link } = currentSection();
  if (link === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  link.setAttribute("aria-current", "location");
  currentLink = link;
}

function scheduleUpdate() {
  if (updatePending) return;
  updatePending = true;
  requestAnimationFrame(update);
}

function trackTarget(hash) {
  requestedHash = hash;
  reachedTarget = false;
  scheduleUpdate();
}

navigation.addEventListener("click", event => {
  const link = event.target.closest('a[href*="#"]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) trackTarget(link.hash);
});
addEventListener("hashchange", () => trackTarget(location.hash));
addEventListener("pageshow", () => trackTarget(location.hash));
addEventListener("scroll", scheduleUpdate, { passive: true });
addEventListener("resize", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.querySelector(".profile-home"));
update();
