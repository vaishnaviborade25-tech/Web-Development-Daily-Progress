const paragraph = document.getElementById("#myPara");


const redbutton = document.getElementById("#redBtn");
const bluebutton = document.getElementById("#greenBtn");
const greenbutton = document.getElementById("#blueBtn");

redbutton.addEventListener("click", function () {
    paragraph.style.color = "Red";
});

greenbutton.addEventListener("click", function () {
    paragraph.style.color = "green";
});

bluebutton.addEventListener("click", function () {
    paragraph.style.color = "blue";
});                                             