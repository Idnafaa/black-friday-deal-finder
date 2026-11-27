// FridayFinds board logic: hash routing (#/ and #/deal/<id>), live search and
// filters, and sorting. All state lives in this module; the data is the local
// data.js file, so the page works fully offline once loaded.

import { deals } from "./data.js";
import { boardHtml, detailHtml, missingHtml, pctOff } from "./views.js";

const root = document.getElementById("app");
const state = { query: "", category: "", store: "", minOff: 0, sort: "off" };

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();
const stats = {
  total: deals.length,
  stores: stores.length,
  great: deals.filter((d) => pctOff(d) >= 50).length,
  topSave: Math.max(...deals.map((d) => d.was - d.price)),
};

function visibleDeals() {
  const q = state.query.trim().toLowerCase();
  const list = deals.filter((d) =>
    (!q || (d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) &&
    (!state.category || d.category === state.category) &&
    (!state.store || d.store === state.store) &&
    pctOff(d) >= state.minOff
  );
  const by = {
    off: (a, b) => pctOff(b) - pctOff(a),
    save: (a, b) => (b.was - b.price) - (a.was - a.price),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  }[state.sort];
  return list.sort(by);
}

function renderBoard() {
  root.innerHTML = boardHtml({
    deals, shown: visibleDeals(), categories, stores, stats,
    query: state.query, category: state.category, store: state.store,
    minOff: state.minOff, sort: state.sort,
  });
  const bind = (id, key, parse = (v) => v) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => { state[key] = parse(el.value); rerenderKeepingFocus(id); });
  };
  bind("q", "query");
  bind("f-category", "category");
  bind("f-store", "store");
  bind("f-minoff", "minOff", Number);
  bind("f-sort", "sort");
  document.getElementById("filters").addEventListener("submit", (e) => e.preventDefault());
}

// Re-render after a filter change without losing the search box focus/caret.
function rerenderKeepingFocus(id) {
  const wasSearch = id === "q";
  const caret = wasSearch ? document.getElementById("q").selectionStart : null;
  renderBoard();
  if (wasSearch) {
    const el = document.getElementById("q");
    el.focus();
    el.setSelectionRange(caret, caret);
  }
}

function route() {
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const deal = deals.find((d) => d.id === m[1]);
    root.innerHTML = deal ? detailHtml(deal) : missingHtml();
    window.scrollTo(0, 0);
  } else {
    renderBoard();
  }
}

window.addEventListener("hashchange", route);
route();
