const nameInput = document.getElementById("nameInput");
const greeting = document.getElementById("greeting");

document.getElementById("greetBtn").addEventListener("click", function() {

    const name = nameInput.value;

    greeting.textContent = `Hello ${name}! Welcome to JavaScript.`;

});