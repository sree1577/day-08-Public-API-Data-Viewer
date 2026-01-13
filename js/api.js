const BASE_URL = "https://randomuser.me/api/";

export async function fetchUsers(page = 1, results = 20) {
  const res = await fetch(`${BASE_URL}?page=${page}&results=${results}&seed=explorer`);
  if (!res.ok) throw new Error("API Error");
  const data = await res.json();
  return data.results;
}
