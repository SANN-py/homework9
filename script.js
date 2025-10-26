const start_screen = document.getElementById("login_screen");
const second_screen = document.getElementById("register_screen");
const title = document.querySelector("title");

function show_register() {
  start_screen.classList.remove("active");
  second_screen.classList.add("active");
  title.textContent = "register";
}

function show_login() {
  second_screen.classList.remove("active");
  start_screen.classList.add("active");
  title.textContent = "login";
}
