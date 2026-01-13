export function applyFilters(users, search, city, nationality) {
  const q = search.toLowerCase();

  return users.filter(user => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();

    const matchesSearch =
      fullName.includes(q) ||
      user.email.toLowerCase().includes(q);

    const matchesCity = !city || user.location.city === city;
    const matchesNation = !nationality || user.nat === nationality;

    return matchesSearch && matchesCity && matchesNation;
  });
}

export function getUniqueCities(users) {
  return [...new Set(users.map(u => u.location.city))];
}

export function getUniqueNations(users) {
  return [...new Set(users.map(u => u.nat))];
}
