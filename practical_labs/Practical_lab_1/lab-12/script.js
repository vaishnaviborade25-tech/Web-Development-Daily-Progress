const buttons = document.querySelectorAll(".removeBtn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.parentElement.remove();
    });
});