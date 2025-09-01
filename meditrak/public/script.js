const form = document.getElementById("authForm");
const formTitle = document.getElementById("form-title");
const extraFields = document.getElementById("extraFields");
const submitBtn = document.getElementById("submitBtn");
const toggleForm = document.getElementById("toggleForm");
const message = document.getElementById("message");

let isLogin = true; // Start with login

toggleForm.addEventListener("click", () => {
  isLogin = !isLogin;
  if (isLogin) {
    formTitle.textContent = "Login";
    submitBtn.textContent = "Login";
    toggleForm.textContent = "Don’t have an account? Register";
    extraFields.style.display = "none";
  } else {
    formTitle.textContent = "Register";
    submitBtn.textContent = "Register";
    toggleForm.textContent = "Already have an account? Login";
    extraFields.style.display = "block";
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const fullName = document.getElementById("fullName").value;
  const role = document.getElementById("role").value;

  const endpoint = isLogin ? "/login" : "/register";
  const body = isLogin
    ? { username, password }
    : { username, password, fullName, role };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    if (res.ok) {
      message.style.color = "green";
      message.textContent = data.message || "Success!";
      if (isLogin) {
        localStorage.setItem("user", JSON.stringify(data.user));
        window.location.href = "dashboard.html";
      }
    } else {
      message.style.color = "red";
      message.textContent = data.message || "Something went wrong";
    }
  } catch (err) {
    message.style.color = "red";
    message.textContent = "Server error. Please try again.";
  }
});
