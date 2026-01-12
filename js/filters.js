function populateFilters(users) {
  const cityFilter = document.getElementById("cityFilter");
  const companyFilter = document.getElementById("companyFilter");

  [...new Set(users.map(u => u.address.city))].forEach(city => {
    cityFilter.innerHTML += `<option value="${city}">${city}</option>`;
  });

  [...new Set(users.map(u => u.company.name))].forEach(company => {
    companyFilter.innerHTML += `<option value="${company}">${company}</option>`;
  });
}
