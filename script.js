const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const message = document.getElementById("message");
const showPass = document.getElementById("showPass");

showPass.addEventListener("change", () => {
    password.type = showPass.checked ? "text" : "password";
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (username.value === "admin" && password.value === "12345") {
        message.style.color = "green";
        message.textContent = "Login Successful!";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid Username or Password";
    }
});
