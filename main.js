
// =========================
// THE MYSTERY FILES
// MAIN JAVASCRIPT
// =========================


// DISPLAY THE CURRENT DATE

const dateElement = document.getElementById("current-date");

if (dateElement) {
    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    }).toUpperCase();
}


// AUTOMATICALLY UPDATE THE COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
