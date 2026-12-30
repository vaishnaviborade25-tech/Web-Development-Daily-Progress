const dateBtn = document.getElementById("dateBtn");
const date = document.getElementById("date");

dateBtn.addEventListener("click", function() {
    const today = new Date();

    date.textContent = today.toLocaleDateString("en-IN");
});