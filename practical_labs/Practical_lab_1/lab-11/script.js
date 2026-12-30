const itemInput = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

document.getElementById("addBtn").addEventListener("click", function() {
    const item = itemInput.value.trim();

    if (item !== "") {
        const li = document.createElement("li");
        li.textContent = item;
        itemList.appendChild(li);
        itemInput.value = "";
    }
});