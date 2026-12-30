const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const tableBody = document.getElementById("tableBody");

document.getElementById("addBtn").addEventListener("click", function() {
    const name = nameInput.value.trim();
    const age = Number(ageInput.value);

    if (name === "" || ageInput.value === "" || age < 1 || age > 120) {
        alert("Please enter valid name and age.");
        return;
    }

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const ageCell = document.createElement("td");

    nameCell.textContent = name;
    ageCell.textContent = age;

    row.appendChild(nameCell);
    row.appendChild(ageCell);

    tableBody.appendChild(row);

    nameInput.value = "";
    ageInput.value = "";
});