// Wiring: fills the filter controls from the deals, re-renders the grid on
// every change, and routes #/ (the board) and #deal/<id> (one deal's page).
// The controls are plain selects and an input, so they work with no
// framework and no network.

import { DEALS } from "./deals.js";
import { applyFilters, sortDeals, uniqueValues, DISCOUNT_BANDS } from "./filters.js";
import { dealCard, renderStats, renderDetail, renderFrontpage } from "./render.js";

const grid = document.getElementById("grid");
const countLine = document.getElementById("count-line");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const bandSelect = document.getElementById("band");
const sortSelect = document.getElementById("sort");
const boardView = document.getElementById("board-view");
const detailView = document.getElementById("detail-view");

function fillSelect(select, values, allLabel) {
  select.textContent = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.appendChild(all);
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

function readStateFromHash() {
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#deal/")) return { view: "detail", id: hash.slice(6) };
  return { view: "board" };
}

function currentFilters() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    band: bandSelect.value,
  };
}

const SORT_LABEL = {
  score: "highest Deal Score first",
  discount: "biggest discount first",
  saving: "biggest saving first",
  "price-low": "lowest price first",
  "price-high": "highest price first",
};

function renderBoard() {
  const rows = sortDeals(applyFilters(DEALS, currentFilters()), sortSelect.value);
  grid.textContent = "";
  for (const deal of rows) grid.appendChild(dealCard(deal));
  countLine.textContent = rows.length === DEALS.length
    ? "Showing all " + DEALS.length + " deals, " + (SORT_LABEL[sortSelect.value] || "biggest discount first") + "."
    : "Showing " + rows.length + " of " + DEALS.length + " deals.";
  if (rows.length === 0) {
    countLine.textContent = "No deals match those filters — try clearing the search or widening the discount.";
  }
}

function renderRoute() {
  const state = readStateFromHash();
  if (state.view === "detail") {
    const deal = DEALS.find((d) => d.id === state.id);
    if (deal) {
      boardView.hidden = true;
      detailView.hidden = false;
      renderDetail(detailView, deal);
      window.scrollTo(0, 0);
      return;
    }
  }
  detailView.hidden = true;
  boardView.hidden = false;
  renderBoard();
}

fillSelect(categorySelect, uniqueValues(DEALS, "category"), "All categories");
fillSelect(storeSelect, uniqueValues(DEALS, "store"), "All stores");
fillSelect(bandSelect, Object.keys(DISCOUNT_BANDS).filter((k) => k !== "all"), "Any discount");
for (const opt of bandSelect.options) {
  if (opt.value !== "all") opt.textContent = DISCOUNT_BANDS[opt.value].label;
}

// A filtered view is shareable: ?q=airpods, ?category=Audio, ?store=Amazon,
// ?band=d50 (50% off or more) and ?sort=saving all set the controls on load,
// so a link to a filtered board opens on that board.
function initFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q) searchInput.value = q;
  for (const [key, select] of [["category", categorySelect], ["store", storeSelect], ["band", bandSelect], ["sort", sortSelect]]) {
    const value = params.get(key);
    if (value && [...select.options].some((o) => o.value === value)) select.value = value;
  }
}
initFromQuery();
renderStats(document.getElementById("stats"));
renderFrontpage(document.getElementById("frontpage"));
for (const input of [searchInput, categorySelect, storeSelect, bandSelect, sortSelect]) {
  input.addEventListener("input", renderBoard);
  input.addEventListener("change", renderBoard);
}
window.addEventListener("hashchange", renderRoute);
renderRoute();
