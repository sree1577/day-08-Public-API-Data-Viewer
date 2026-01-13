export function renderUsers(users, favorites, container, onUserClick, onFav) {
  container.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "user-card";

    const fullName = `${user.name.first} ${user.name.last}`;

    card.innerHTML = `
      <span class="favorite">${favorites.includes(user.login.uuid) ? "⭐" : "☆"}</span>
      <img src="${user.picture.large}" alt="${fullName}" />
      <h3>${fullName}</h3>
      <p>${user.email}</p>
      <p>${user.location.city}, ${user.nat}</p>
    `;

    card.querySelector(".favorite").onclick = (e) => {
      e.stopPropagation();
      onFav(user.login.uuid);
    };

    card.onclick = () => onUserClick(user);
    container.appendChild(card);
  });
}

export function openModal(user) {
  const modal = document.getElementById("userModal");
  const body = document.getElementById("modalBody");

  if (!user || !user.name) {
    // don't show an empty modal — show a short message instead
    body.innerHTML = `<p>Sorry, user details are unavailable.</p>`;
    modal.classList.remove("hidden");
    return;
  }

  try {
    body.innerHTML = `
      <img src="${user.picture.large}" style="width:120px;border-radius:50%" />
      <h2>${user.name.first} ${user.name.last}</h2>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone}</p>
      <p>Age: ${user.dob?.age ?? 'N/A'}</p>
      <p>City: ${user.location?.city ?? 'N/A'}</p>
      <p>Country: ${user.location?.country ?? 'N/A'}</p>
    `;
  } catch (err) {
    body.innerHTML = `<p>Unable to show details.</p>`;
  }

  modal.classList.remove("hidden");
}

export function closeModal() {
  const modal = document.getElementById("userModal");
  const body = document.getElementById("modalBody");
  modal.classList.add("hidden");
  body.innerHTML = ""; // clear content so you don't see an empty white box later
}
