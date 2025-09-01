const user = JSON.parse(localStorage.getItem("user"));
const userInfoDiv = document.getElementById("userInfo");

if (!user) {
  window.location.href = "index.html";
} else {
  userInfoDiv.innerHTML = `
    <p><b>Username:</b> ${user.username}</p>
    <p><b>Full Name:</b> ${user.fullName || "N/A"}</p>
    <p><b>Role:</b> ${user.role}</p>
  `;
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}
