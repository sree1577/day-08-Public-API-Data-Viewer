const userList = document.getElementById("userList");
const statusMessage = document.getElementById("statusMessage");

function renderUsers(users, favorites) {
  userList.innerHTML = "";

  if (users.length === 0) {
    statusMessage.textContent = "No users found";
    return;
  }

  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "user-card";

    const isFav = favorites.includes(user.id);

    card.innerHTML = `
      <div class="favorite ${isFav ? "active" : ""}" data-id="${user.id}">★</div>
      <h3>${user.name}</h3>
      <p>${user.email}</p>
      <p>${user.company.name}</p>
      <p>${user.address.city}</p>
    `;

    userList.appendChild(card);
  });
}
