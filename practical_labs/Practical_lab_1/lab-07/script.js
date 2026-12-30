const input = document.getElementById("userInput");
const result = document.getElementById("result");

document.getElementById("displayBtn").addEventListener("click", function() {
    result.textContent = "You entered: " + input.value;
});