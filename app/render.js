// Rendering: builds the deal cards, the detail view and the stats bar from
// the deals data. No network, no templates from outside — everything is
// plain DOM built from deals.js, so the screenshots always show the same
// numbers the data file carries.

import { DEALS, SIGNAL_LABEL, discountPct, savedUsd, dealScore, scoreWhy, historyNote } from "./deals.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return "27 Nov 2026, " + String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0") + " UTC";
}

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function signalBadge(deal) {
  const badge = el("span", "signal signal-" + deal.signal, SIGNAL_LABEL[deal.signal]);
  return badge;
}

export function dealCard(deal) {
  const card = el("article", "card");
  const head = el("div", "card-head");
  head.appendChild(el("span", "store-chip", deal.store));
  head.appendChild(el("span", "cat-chip", deal.category));
  card.appendChild(head);

  const title = el("h3", "card-title");
  const link = document.createElement("a");
  link.href = "#deal/" + deal.id;
  link.textContent = deal.name;
  title.appendChild(link);
  card.appendChild(title);

  const prices = el("div", "prices");
  prices.appendChild(el("span", "sale", money(deal.sale)));
  prices.appendChild(el("span", "was", money(deal.was)));
  const off = el("span", "off-badge", "−" + discountPct(deal) + "%");
  prices.appendChild(off);
  card.appendChild(prices);
  card.appendChild(el("p", "saved", "You save " + money(savedUsd(deal)) + " vs the usual price"));

  const score = el("p", "score-line");
  score.appendChild(el("strong", null, "Deal score " + dealScore(deal) + "/100"));
  score.appendChild(document.createTextNode(" — " + scoreWhy(deal)));
  card.appendChild(score);

  const signal = el("p", "signal-line");
  signal.appendChild(signalBadge(deal));
  const history = historyNote(deal);
  if (history) signal.appendChild(el("span", "history-chip", history));
  signal.appendChild(el("span", "evidence", deal.evidence));
  card.appendChild(signal);

  const others = sameProductElsewhere(deal);
  if (others.length > 0) {
    const otherMin = Math.min(...others.map((o) => o.sale));
    const cheapest = deal.sale < otherMin;
    const samePrice = deal.sale === otherMin;
    card.appendChild(el("p", "also", "Also " + money(others[0].sale) + " at " + others[0].store + (cheapest ? " — this is the cheapest." : samePrice ? " — same price there." : " — cheaper there.")));
  }

  const meta = el("p", "meta", "Checked " + checkedLabel(deal.checked) + " · Source: " + deal.source);
  card.appendChild(meta);

  const shop = document.createElement("a");
  shop.className = "shop-link";
  shop.href = deal.url;
  shop.target = "_blank";
  shop.rel = "noopener";
  shop.textContent = "View at " + deal.store + " →";
  card.appendChild(shop);
  return card;
}

export function topDeals(n) {
  return DEALS.slice().sort((a, b) => dealScore(b) - dealScore(a) || savedUsd(b) - savedUsd(a)).slice(0, n);
}

// The Frontpage: the 10 best deals by Deal Score, the way a deal editor
// would pick them — highest score first, ties broken by dollars saved.
export function renderFrontpage(root) {
  root.textContent = "";
  root.appendChild(el("h2", null, "Frontpage — the 10 best deals"));
  root.appendChild(el("p", "frontpage-note", "Picked by Deal Score, not by discount alone: a 67%-off all-time low outranks a 67%-off routine cut."));
  const list = el("ol", "frontpage-list");
  for (const [i, deal] of topDeals(10).entries()) {
    const li = el("li", null);
    const a = document.createElement("a");
    a.href = "#deal/" + deal.id;
    a.textContent = deal.name;
    li.appendChild(a);
    li.appendChild(document.createTextNode(" — " + deal.store + " " + money(deal.sale) + " · score " + dealScore(deal) + "/100"));
    list.appendChild(li);
  }
  root.appendChild(list);
}

export function renderStats(root) {
  const totalSaved = DEALS.reduce((sum, d) => sum + (d.was - d.sale), 0);
  const best = DEALS.reduce((a, b) => (discountPct(b) > discountPct(a) ? b : a), DEALS[0]);
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const cats = new Set(DEALS.map((d) => d.category)).size;
  const lows = DEALS.filter((d) => d.signal === "all-time-low").length;
  const items = [
    [String(DEALS.length), "deals checked"],
    [String(stores), "stores"],
    [String(cats), "categories"],
    [money(Math.round(totalSaved)), "total savings"],
    [lows + " ×", "all-time lows"],
    ["−" + discountPct(best) + "%", "deepest cut"],
  ];
  root.textContent = "";
  for (const [num, label] of items) {
    const cell = el("div", "stat");
    cell.appendChild(el("span", "stat-num", num));
    cell.appendChild(el("span", "stat-label", label));
    root.appendChild(cell);
  }
}

export function sameProductElsewhere(deal) {
  return DEALS.filter((d) => d.name === deal.name && d.id !== deal.id);
}

export function renderDetail(root, deal) {
  root.textContent = "";
  const back = document.createElement("a");
  back.className = "back-link";
  back.href = "#/";
  back.textContent = "← All deals";
  root.appendChild(back);

  const wrap = el("div", "detail");
  wrap.appendChild(el("h2", "detail-title", deal.name));
  const chips = el("div", "card-head");
  chips.appendChild(el("span", "store-chip", deal.store));
  chips.appendChild(el("span", "cat-chip", deal.category));
  wrap.appendChild(chips);

  const prices = el("div", "prices prices-big");
  prices.appendChild(el("span", "sale", money(deal.sale)));
  prices.appendChild(el("span", "was", money(deal.was)));
  prices.appendChild(el("span", "off-badge", "−" + discountPct(deal) + "%"));
  wrap.appendChild(prices);
  wrap.appendChild(el("p", "saved", "You save " + money(savedUsd(deal)) + " vs the usual price of " + money(deal.was)));

  const verdict = el("div", "verdict");
  verdict.appendChild(el("h3", null, "Is it really a deal?"));
  const line = el("p", "signal-line");
  line.appendChild(signalBadge(deal));
  const history = historyNote(deal);
  if (history) line.appendChild(el("span", "history-chip", history));
  line.appendChild(el("span", "evidence", deal.evidence));
  verdict.appendChild(line);
  const scoreLine = el("p", "score-line");
  scoreLine.appendChild(el("strong", null, "Deal score " + dealScore(deal) + "/100"));
  scoreLine.appendChild(document.createTextNode(" — " + scoreWhy(deal) + ". The score is discount % + signal bonus + savings bonus, capped at 100."));
  verdict.appendChild(scoreLine);
  wrap.appendChild(verdict);

  wrap.appendChild(el("p", "meta", "Price checked " + checkedLabel(deal.checked) + " · Source: " + deal.source + " · Prices move on Black Friday — check the price at the store before you buy."));

  const others = sameProductElsewhere(deal);
  if (others.length > 0) {
    wrap.appendChild(el("h3", null, "Same product at another store"));
    const list = el("ul", "compare-list");
    for (const o of others) {
      const li = el("li", null);
      li.appendChild(el("strong", null, o.store + ": "));
      li.appendChild(document.createTextNode(money(o.sale) + " (was " + money(o.was) + ", −" + discountPct(o) + "%) — "));
      const a = document.createElement("a");
      a.href = o.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View at " + o.store;
      li.appendChild(a);
      list.appendChild(li);
    }
    wrap.appendChild(list);
  }

  const shop = document.createElement("a");
  shop.className = "shop-link shop-link-big";
  shop.href = deal.url;
  shop.target = "_blank";
  shop.rel = "noopener";
  shop.textContent = "View at " + deal.store + " →";
  wrap.appendChild(shop);
  root.appendChild(wrap);
}
