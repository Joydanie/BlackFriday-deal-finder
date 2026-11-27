// HTML for DealBeacon, built from the deal data. Every value is escaped before
// it goes into the page, so a store or product name can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "")}`;
const usd2 = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

// The "really a deal" signal. It is computed only from the discount against the
// usual price the source gave, so it never claims a price history we did not
// check: a deep cut is a standout, a small cut is a routine sale price.
export function verdict(d) {
  const p = percentOff(d);
  if (p >= 50) return { label: "Deep cut", cls: "v-deep", note: `${p}% off — one of the steepest cuts on this board` };
  if (p >= 30) return { label: "Strong deal", cls: "v-strong", note: `${p}% off — a strong price vs the usual ${usd(d.was)}` };
  if (p >= 15) return { label: "Good deal", cls: "v-good", note: `${p}% off — a solid saving of ${usd2(saved(d))}` };
  if (p >= 10) return { label: "Modest deal", cls: "v-modest", note: `${p}% off — a modest cut, compare before you buy` };
  return { label: "Routine sale", cls: "v-routine", note: `${p}% off — barely below the usual price` };
}

export function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd2(saved(d))}</p>
  <p class="verdict ${v.cls}">${v.label} · ${escape(v.note)}</p>
  <p class="meta">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p><a class="go" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function grid(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches those filters. Try clearing the search or lowering the minimum discount.</p>';
  return `<div class="grid">${deals.map(card).join("")}</div>`;
}

export function statsLine(all, shown) {
  const best = Math.max(...all.map(percentOff));
  const total = all.reduce((s, d) => s + saved(d), 0);
  return `<p class="stats"><strong>${shown} of ${all.length} deals</strong> · deepest cut ${best}% off · ${usd2(total)} total savings across the board · prices checked Nov 27, 2026</p>`;
}

export function detail(d, similar) {
  const v = verdict(d);
  const sim = similar.filter((x) => x.id !== d.id).slice(0, 3);
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save big">You save ${usd2(saved(d))} vs the usual price of ${usd2(d.was)}.</p>
  <p class="verdict ${v.cls} big">${v.label} · ${escape(v.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="go big" href="${escape(d.url)}" rel="noopener" target="_blank">Find it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">Prices move during Black Friday week — the store page is the final word. This board lists the price the source above showed when it was checked.</p>
</article>
${sim.length ? `<h2>More in ${escape(d.category)}</h2><div class="grid">${sim.map(card).join("")}</div>` : ""}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
