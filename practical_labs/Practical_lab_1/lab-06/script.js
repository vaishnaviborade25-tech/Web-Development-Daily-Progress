const text = document.getElementById("text");

document.getElementById("toggleBtn").addEventListener("click", function() {

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }

});