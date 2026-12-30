const button = document.getElementById("changeBtn");

const colors = ["lightblue", "lightgreen", "pink", "yellow"];
let index = 0;

button.addEventListener("click", function() {
    document.body.style.backgroundColor = colors[index];
    index = (index + 1) % colors.length;
});