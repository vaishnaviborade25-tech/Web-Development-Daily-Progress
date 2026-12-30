const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

function calculate(operation) {
    const a = Number(num1.value);
    const b = Number(num2.value);

    if (num1.value === "" || num2.value === "") {
        result.textContent = "Please enter both numbers.";
        return;
    }

    if (operation === "add") {
        result.textContent = "Result: " + (a + b);
    }
    else if (operation === "subtract") {
        result.textContent = "Result: " + (a - b);
    }
    else if (operation === "multiply") {
        result.textContent = "Result: " + (a * b);
    }
    else if (operation === "divide") {
        if (b === 0) {
            result.textContent = "Cannot divide by zero.";
        } else {
            result.textContent = "Result: " + (a / b);
        }
    }
}

document.getElementById("add").addEventListener("click", () => calculate("add"));
document.getElementById("subtract").addEventListener("click", () => calculate("subtract"));
document.getElementById("multiply").addEventListener("click", () => calculate("multiply"));
document.getElementById("divide").addEventListener("click", () => calculate("divide"));