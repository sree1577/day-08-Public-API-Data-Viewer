import { fetchUsers } from "./api.js";
import { applyFilters, getUniqueCities, getUniqueNations } from "./filters.js";
import { renderUsers, openModal, closeModal } from "./ui.js";

const USERS_PER_PAGE = 6;

let users = [];
let filtered = [];
let page = 1;

const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const container = document.getElementById("userContainer");
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const companyFilter = document.getElementById("companyFilter"); // now nationality
const pageInfo = document.getElementById("pageInfo");
const errorBox = document.getElementById("errorBox");

async function init() {
  try {
    users = await fetchUsers(page, 30);
    filtered = users;
    populateFilters();
    updateUI();
  } catch {
    errorBox.classList.remove("hidden");
  }
}

function populateFilters() {
  cityFilter.innerHTML = `<option value="">All Cities</option>`;
  getUniqueCities(users).forEach(city =>
    cityFilter.innerHTML += `<option>${city}</option>`
  );

  companyFilter.innerHTML = `<option value="">All Nationalities</option>`;
  getUniqueNations(users).forEach(nat =>
    companyFilter.innerHTML += `<option>${nat}</option>`
  );
}

function updateUI() {
  const start = (page - 1) * USERS_PER_PAGE;
  const pageUsers = filtered.slice(start, start + USERS_PER_PAGE);

  renderUsers(pageUsers, favorites, container, openModal, toggleFavorite);
  pageInfo.textContent = `Page ${page}`;
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  idx > -1 ? favorites.splice(idx, 1) : favorites.push(id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  updateUI();
}

function applyAllFilters() {
  filtered = applyFilters(
    users,
    searchInput.value,
    cityFilter.value,
    companyFilter.value
  );
  page = 1;
  updateUI();
}

/* Events */
searchInput.oninput = applyAllFilters;
cityFilter.onchange = applyAllFilters;
companyFilter.onchange = applyAllFilters;

document.getElementById("prevBtn").onclick = () => {
  if (page > 1) page--, init();
};

document.getElementById("nextBtn").onclick = () => {
  page++, init();
};

document.getElementById("retryBtn").onclick = init;
document.getElementById("closeModal").onclick = closeModal;

// allow clicking the overlay (outside modal content) to close the modal
const userModal = document.getElementById("userModal");
userModal.onclick = (e) => {
  if (e.target === userModal) closeModal();
};

document.getElementById("themeToggle").onclick = () =>
  document.body.classList.toggle("dark");

init();
