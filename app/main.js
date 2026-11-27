// DealBeacon: a deal finder that runs from static files. Hash routes:
//   #/            the board, with search, category, store and discount filters
//   #/deal/<id>   one deal, with more from its category
// Filters, sorting and search all run in the browser against the deals in
// data.js, so the site needs no network to work. window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { deals } from "./data.js";
import { detail, grid, missing, statsLine } from "./views.js";

const app = document.getElementById("app");
const count = document.getElementById("count");
const search = document.getElementById("search");
const category = document.getElementById("category");
const store = document.getElementById("store");
const minOff = document.getElementById("minoff");
const sort = document.getElementById("sort");
const clear = document.getElementById("clear");

const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;

function fillOptions() {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  for (const c of cats) category.insertAdjacentHTML("beforeend", `<option>${c}</option>`);
  for (const s of stores) store.insertAdjacentHTML("beforeend", `<option>${s}</option>`);
}

function current() {
  const q = search.value.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (category.value && d.category !== category.value) return false;
    if (store.value && d.store !== store.value) return false;
    if (minOff.value && percentOff(d) < Number(minOff.value)) return false;
    return true;
  });
  const by = sort.value;
  const byDiscount = (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a);
  const bySaved = (a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a);
  const byLow = (a, b) => a.price - b.price;
  const byHigh = (a, b) => b.price - a.price;
  const byStore = (a, b) => a.store.localeCompare(b.store) || byDiscount(a, b);
  shown = [...shown].sort(by === "saved" ? bySaved : by === "low" ? byLow : by === "high" ? byHigh : by === "store" ? byStore : byDiscount);
  return shown;
}

function renderList() {
  const shown = current();
  document.title = "DealBeacon — Real Black Friday deals, checked";
  count.innerHTML = statsLine(deals, shown.length);
  app.innerHTML = grid(shown);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealBeacon`;
    if (found) {
      const similar = deals.filter((d) => d.category === found.category);
      app.innerHTML = detail(found, similar);
    } else {
      app.innerHTML = missing();
    }
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

for (const el of [search, category, store, minOff, sort]) {
  el.addEventListener("input", () => {
    if (!location.hash.startsWith("#/deal/")) renderList();
  });
  el.addEventListener("change", () => {
    if (!location.hash.startsWith("#/deal/")) renderList();
  });
}
clear.addEventListener("click", () => {
  search.value = "";
  category.value = "";
  store.value = "";
  minOff.value = "";
  sort.value = "discount";
  renderList();
});

fillOptions();
window.addEventListener("hashchange", render);
render();
