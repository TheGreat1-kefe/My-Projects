const nameInput = document.getElementById("Name");
const priceInput = document.getElementById("Price");
const qtyInput = document.getElementById("Qty");
const addBtn = document.getElementById("addbtn");
const tbody = document.getElementById("tbody");

addBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    const qty = parseInt(qtyInput.value);


if (!name || isNaN(price) || isNaN(qty)) {
    alert("Please fill in all fields with valid values.");
    return;
}

if (price < 0 || qty < 0) {
    alert("Price and Quantity cannot be negative.");
    return;
}

const row = document.createElement("tr");

row.innerHTML = `
    <td>${name}</td>
    <td>$${price.toFixed(2)}</td>
    <td>${qty}</td>
  `;

tbody.appendChild(row);

nameInput.value = "";
priceInput.value = "";
qtyInput.value = "";
nameInput.focus();
});
  