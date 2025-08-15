const userList = document.getElementById("userList");
const errorMsg = document.getElementById("errorMsg");
const reloadBtn = document.getElementById("reloadBtn");

function showLoader() {
  userList.innerHTML = '<div class="loader">Loading users...</div>';
  errorMsg.textContent = "";
}

async function fetchUsers() {
  showLoader();

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed to fetch user data");

    const users = await res.json();
    displayUsers(users);
  } catch (err) {
    userList.innerHTML = "";
    errorMsg.textContent = `❌ ${err.message}`;
  }
}

function displayUsers(users) {
  userList.innerHTML = "";
  users.forEach((user) => {
    const address = `${user.address.suite}, ${user.address.street}, ${user.address.city}, ${user.address.zipcode}`;
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${address}</p>
    `;
    userList.appendChild(card);
  });
}

reloadBtn.addEventListener("click", fetchUsers);
window.addEventListener("load", fetchUsers);