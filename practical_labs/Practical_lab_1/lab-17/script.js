const language = document.getElementById("language");
const result = document.getElementById("result");

language.addEventListener("change", function() {
    result.textContent = language.value
        ? "Selected Language: " + language.value
        : "Please select a language.";
});