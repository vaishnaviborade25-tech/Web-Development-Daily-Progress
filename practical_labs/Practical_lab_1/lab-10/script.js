const birthYear = document.getElementById("birthYear");
const result = document.getElementById("result");

document.getElementById("calculateBtn").addEventListener("click", function() {

    const year = Number(birthYear.value);
    const currentYear = new Date().getFullYear();

    if (year < 1900 || year > currentYear || !birthYear.value) {
        result.textContent = "Enter a valid birth year.";
    } else {
        const age = currentYear - year;
        result.textContent = "Your age is " + age + " years.";
    }
});