// Search, filter and sort: pure functions over the deals list, so the page
// and the tests (if any) share the same rules. A filter never hides a deal
// silently — the page always says how many of the deals match.

import { discountPct, dealScore } from "./deals.js";

export const DISCOUNT_BANDS = {
  all: { label: "Any discount", min: 0 },
  d50: { label: "50% off or more", min: 50 },
  d30: { label: "30% off or more", min: 30 },
  d15: { label: "15% off or more", min: 15 },
};

export function matchesQuery(deal, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return true;
  return (deal.name + " " + deal.store + " " + deal.category).toLowerCase().includes(q);
}

export function applyFilters(deals, { query = "", category = "all", store = "all", band = "all" } = {}) {
  const min = (DISCOUNT_BANDS[band] || DISCOUNT_BANDS.all).min;
  return deals.filter((d) =>
    matchesQuery(d, query) &&
    (category === "all" || d.category === category) &&
    (store === "all" || d.store === store) &&
    discountPct(d) >= min
  );
}

export function sortDeals(deals, sort) {
  const rows = deals.slice();
  if (sort === "score") return rows.sort((a, b) => dealScore(b) - dealScore(a) || (b.was - b.sale) - (a.was - a.sale));
  if (sort === "discount") return rows.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  if (sort === "saving") return rows.sort((a, b) => (b.was - b.sale) - (a.was - a.sale));
  if (sort === "price-low") return rows.sort((a, b) => a.sale - b.sale);
  if (sort === "price-high") return rows.sort((a, b) => b.sale - a.sale);
  return rows.sort((a, b) => discountPct(b) - discountPct(a));
}

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}
