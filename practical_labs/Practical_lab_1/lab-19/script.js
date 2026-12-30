const message = document.getElementById("message");
const remaining = document.getElementById("remaining");

message.addEventListener("input", function() {
    const count = message.value.length;
    remaining.textContent = (100 - count) + " characters remaining";
});