const text = document.getElementById("text");

document.getElementById("showBtn").addEventListener("click", function() {
    text.style.display = "block";
});

document.getElementById("hideBtn").addEventListener("click", function() {
    text.style.display = "none";
});