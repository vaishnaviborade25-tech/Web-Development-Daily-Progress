const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        message.textContent = "Please fill all fields.";
        message.style.color = "red";
    } else {
        message.textContent = "Registration successful!";
        message.style.color = "green";
    }
});