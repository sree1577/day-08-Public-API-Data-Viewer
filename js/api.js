const API_URL = "https://jsonplaceholder.typicode.com/users";

async function fetchUsers() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("API error");
  return response.json();
}
