const buttons = [
    ["homeBtn", "home"],
    ["aboutBtn", "about"],
    ["contactBtn", "contact"]
];

buttons.forEach(function(item) {
    document.getElementById(item[0]).addEventListener("click", function() {
        document.querySelectorAll(".content").forEach(function(section) {
            section.style.display = "none";
        });

        document.getElementById(item[1]).style.display = "block";
    });
});