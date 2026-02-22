const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

// ==========================
// FETCH & DISPLAY USERS
// ==========================
function fetchUsers() {
  fetch("http://localhost:5000/users")
    .then(response => response.json())
    .then(data => {
      userList.innerHTML = "";

      data.forEach(user => {
        const li = document.createElement("li");

        li.innerHTML = `
          ID: ${user.id} | ${user.name} | ${user.email} | ${user.age}
          <button onclick="editUser(${user.id}, '${user.name}', '${user.email}', ${user.age})">Edit</button>
          <button onclick="deleteUser(${user.id})">Delete</button>
        `;

        userList.appendChild(li);
      });
    })
    .catch(error => console.error("Error fetching users:", error));
}

// ==========================
// ADD USER
// ==========================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

  fetch("http://localhost:5000/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      age
    })
  })
    .then(response => response.json())
    .then(() => {
      form.reset();
      fetchUsers();
    })
    .catch(error => console.error("Error adding user:", error));
});

// ==========================
// DELETE USER
// ==========================
function deleteUser(id) {
  fetch(`http://localhost:5000/users/${id}`, {
    method: "DELETE"
  })
    .then(() => fetchUsers())
    .catch(error => console.error("Error deleting user:", error));
}

// ==========================
// EDIT USER
// ==========================
function editUser(id, name, email, age) {
  const newName = prompt("Enter new name:", name);
  const newEmail = prompt("Enter new email:", email);
  const newAge = prompt("Enter new age:", age);

  if (!newName || !newEmail || !newAge) {
    alert("All fields required!");
    return;
  }

  fetch(`http://localhost:5000/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: newName,
      email: newEmail,
      age: newAge
    })
  })
    .then(() => fetchUsers())
    .catch(error => console.error("Error updating user:", error));
}

// Load users when page opens
fetchUsers();