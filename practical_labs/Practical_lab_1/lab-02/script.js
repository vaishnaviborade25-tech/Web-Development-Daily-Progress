
const paragraph = document.querySelector("#myPara");

const button = document.querySelector("#changeBtn");

button.addEventListener("click", function() {

    paragraph.textContent = "Hello! The paragraph content has changed.";

});