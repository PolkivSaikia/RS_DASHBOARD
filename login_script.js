// Same shape as your real credentials check — swap this block for your
// actual users.js/roles.js lookup later, rest of the file stays the same.
const credentials = {
  polkiv_saikia: "admin123",
  // ...rest of your real user list goes here
};

const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (credentials[user] && credentials[user] === pass) {
    localStorage.setItem("currentUser", user);
    window.location.href = "admin_index.html";
  } else {
    errorMsg.textContent = "That username or password isn't right. Try again.";
    errorMsg.hidden = false;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
