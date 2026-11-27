// FridayFinds views: pure string builders for the board and the deal page.
// The deal-quality signal lives here — a plain-English verdict computed from
// the discount, so a shopper can tell a genuine doorbuster from a token cut.

export function money(n) {
  const v = Math.round(n * 100) / 100; // shed float dust like 1200.0000001 first
  return "$" + (Number.isInteger(v) ? v.toLocaleString("en-US") : v.toFixed(2));
}

export function pctOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function verdict(deal) {
  const pct = pctOff(deal);
  const save = deal.was - deal.price;
  if (pct >= 50) return { tier: "great", label: "Great deal", note: `${pct}% off saves ${money(save)} — half price or better, the kind of cut Black Friday is for.` };
  if (pct >= 35) return { tier: "strong", label: "Strong deal", note: `${pct}% off saves ${money(save)} — a deep cut, well above a normal weekly promotion.` };
  if (pct >= 20) return { tier: "good", label: "Good deal", note: `${pct}% off saves ${money(save)} — a real saving, worth taking if you wanted it anyway.` };
  return { tier: "modest", label: "Modest saving", note: `Only ${pct}% off (${money(save)}) — a small cut; it may go lower on Cyber Monday.` };
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

export function cardHtml(deal) {
  const v = verdict(deal);
  return `<a class="card" href="#/deal/${deal.id}">
    <span class="cat">${esc(deal.category)}</span>
    <h2>${esc(deal.title)}</h2>
    <span class="store-chip">${esc(deal.store)}</span>
    <span class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">${pctOff(deal)}% off</span></span>
    <span class="save-line">You save ${money(deal.was - deal.price)} at ${esc(deal.store)}</span>
    <span class="verdict ${v.tier}">${v.label}</span>
    <span class="checked">Checked ${esc(deal.checked)}</span>
  </a>`;
}

export function boardHtml({ deals, shown, query, category, store, minOff, sort, categories, stores, stats }) {
  const opts = (list, current, allLabel) =>
    [`<option value="">${allLabel}</option>`, ...list.map((x) => `<option ${x === current ? "selected" : ""}>${esc(x)}</option>`)].join("");
  const cards = shown.length
    ? `<div class="grid">${shown.map(cardHtml).join("")}</div>`
    : `<div class="empty">No deals match that mix of filters. Loosen the discount floor or clear the search — the board itself is full.</div>`;
  return `<section class="hero">
      <h1>Black Friday, <em>minus the guesswork.</em></h1>
      <p>Every deal below was found and price-checked by our agent on Black Friday itself. Each card shows the store, the sale price, the usual price, when it was checked — and an honest verdict on whether the discount is actually worth it.</p>
      <div class="stats">
        <div class="stat"><b>${stats.total}</b><span>deals checked</span></div>
        <div class="stat"><b>${stats.stores}</b><span>stores</span></div>
        <div class="stat"><b>${stats.great}</b><span>great deals (50%+ off)</span></div>
        <div class="stat"><b>${money(stats.topSave)}</b><span>biggest single saving</span></div>
      </div>
    </section>
    <form class="controls" id="filters">
      <label class="search">Search deals<input id="q" type="search" placeholder="Try: vacuum, LEGO, OLED…" value="${esc(query)}"></label>
      <label>Category<select id="f-category">${opts(categories, category, "All categories")}</select></label>
      <label>Store<select id="f-store">${opts(stores, store, "All stores")}</select></label>
      <label>Min. discount<select id="f-minoff">
        ${[0, 20, 35, 50].map((n) => `<option value="${n}" ${n === minOff ? "selected" : ""}>${n === 0 ? "Any discount" : n + "% off or more"}</option>`).join("")}
      </select></label>
      <label>Sort by<select id="f-sort">
        <option value="off" ${sort === "off" ? "selected" : ""}>Biggest % off</option>
        <option value="save" ${sort === "save" ? "selected" : ""}>Biggest $ saving</option>
        <option value="low" ${sort === "low" ? "selected" : ""}>Price: low to high</option>
        <option value="high" ${sort === "high" ? "selected" : ""}>Price: high to low</option>
      </select></label>
    </form>
    <p class="count-line">Showing <b>${shown.length}</b> of ${deals.length} checked deals.</p>
    ${cards}`;
}

export function detailHtml(deal) {
  const v = verdict(deal);
  return `<article class="detail">
    <a class="back" href="#/">← All deals</a>
    <h1>${esc(deal.title)}</h1>
    <span class="store-chip">${esc(deal.store)}</span>
    <p class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off">${pctOff(deal)}% off</span></p>
    <p class="verdict ${v.tier}">${v.label}</p>
    <dl>
      <dt>Store</dt><dd>${esc(deal.store)}</dd>
      <dt>Category</dt><dd>${esc(deal.category)}</dd>
      <dt>Sale price</dt><dd>${money(deal.price)}</dd>
      <dt>Usual price</dt><dd>${money(deal.was)}</dd>
      <dt>You save</dt><dd>${money(deal.was - deal.price)} (${pctOff(deal)}%)</dd>
      <dt>Checked</dt><dd>${esc(deal.checked)} (Western Indonesia Time)</dd>
      <dt>Read on</dt><dd>${esc(deal.source)}</dd>
    </dl>
    <div class="why"><h2>Is it really a deal?</h2><p>${v.note}</p>
    <p>Verdicts are computed from the discount alone: 50%+ off is a great deal, 35%+ strong, 20%+ good, and anything under that is labelled a modest saving so a small cut never dresses up as a doorbuster.</p></div>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} →</a>
  </article>`;
}

export function missingHtml() {
  return `<div class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></div>`;
}
