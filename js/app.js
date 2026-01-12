const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const companyFilter = document.getElementById("companyFilter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let users = [];
let currentPage = 1;
const perPage = 6;

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function applyFilters() {
  const query = searchInput.value.toLowerCase();

  let filtered = users.filter(u =>
    (u.name + u.email + u.company.name).toLowerCase().includes(query)
  );

  if (cityFilter.value)
    filtered = filtered.filter(u => u.address.city === cityFilter.value);

  if (companyFilter.value)
    filtered = filtered.filter(u => u.company.name === companyFilter.value);

  return filtered;
}

function updateView() {
  const filtered = applyFilters();
  const totalPages = Math.ceil(filtered.length / perPage);

  const start = (currentPage - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  renderUsers(paginated, favorites);
  pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
}

document.addEventListener("click", e => {
  if (e.target.classList.contains("favorite")) {
    const id = Number(e.target.dataset.id);
    favorites = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];

    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateView();
  }
});

searchInput.addEventListener("input", () => {
  currentPage = 1;
  updateView();
});
cityFilter.addEventListener("change", updateView);
companyFilter.addEventListener("change", updateView);

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) currentPage--;
  updateView();
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  updateView();
});

async function startApp() {
  statusMessage.textContent = "Loading users...";
  users = await fetchUsers();
  statusMessage.textContent = "";
  populateFilters(users);
  updateView();
}

startApp();
