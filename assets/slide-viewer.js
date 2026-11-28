const viewer = document.querySelector("[data-slide-viewer]");
const controls = viewer.querySelector(".deck-controls");
const previous = viewer.querySelector("[data-previous]");
const next = viewer.querySelector("[data-next]");
const selector = viewer.querySelector("[data-slide-select]");
const image = viewer.querySelector("[data-slide-image]");
const fullSize = viewer.querySelector("[data-full-size]");
const announcement = viewer.querySelector("[role=status]");
const caption = viewer.querySelector("[data-slide-title]");
const counter = viewer.querySelector("[data-slide-number]");

function showSlide(number, updateUrl = false) {
  const option = selector.options[number - 1];
  if (!option) return;
  const description = `第 ${number} 页，共 ${selector.length} 页，${option.dataset.title}`;
  selector.value = String(number);
  image.alt = description;
  image.src = option.dataset.src;
  caption.textContent = option.dataset.title;
  counter.textContent = number;
  fullSize.href = option.dataset.src;
  previous.disabled = number === 1;
  next.disabled = number === selector.length;
  announcement.textContent = description;
  if (updateUrl) history.replaceState(history.state, "", `#slide-${number}`);
}

function readPageFromAddress() {
  const match = location.hash.match(/^#slide-([1-9]\d*)$/);
  const number = match ? Number(match[1]) : 1;
  showSlide(number <= selector.length ? number : 1);
}

previous.addEventListener("click", () => showSlide(Number(selector.value) - 1, true));
next.addEventListener("click", () => showSlide(Number(selector.value) + 1, true));
selector.addEventListener("change", () => showSlide(Number(selector.value), true));
window.addEventListener("hashchange", readPageFromAddress);
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  if (event.target !== document.body && (!viewer.contains(event.target) || event.target === selector)) return;
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  showSlide(Number(selector.value) + direction, true);
});
readPageFromAddress();
controls.hidden = false;
