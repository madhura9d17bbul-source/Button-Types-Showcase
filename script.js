
function showMessage(message) {
    alert(message);
}

// Danger button
function deleteItem() {
    let answer = confirm("Are you sure you want to delete this item?");

    if (answer) {
        alert("Item deleted successfully!");
    } else {
        alert("Deletion cancelled!");
    }
}

// Toggle button
let isOn = false;

function toggleButton() {
    isOn = !isOn;

    let btn = document.getElementById("toggleBtn");

    btn.innerText = isOn ? "ON" : "OFF";
    btn.style.background = isOn ? "#16a34a" : "#64748b";
}

// Counter button
let count = 0;

function changeCount(value) {
    count += value;

    document.getElementById("count").innerText = count;
}

// Loading button
function loadAction() {
    let btn = document.getElementById("loadBtn");

    btn.disabled = true;
    btn.innerText = "Loading...";

    setTimeout(function() {
        btn.innerText = "Completed!";
        btn.disabled = false;
    }, 2000);
}
