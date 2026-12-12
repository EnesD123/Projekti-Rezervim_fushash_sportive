const filters = document.querySelectorAll(".TabsTextSection button");
const card = document.querySelector(".CardsSectionContainer");
const cancelButton = document.querySelector(".bookingButton");
const bookingStatus = document.getElementById("BookingStatus");
let cancelled = false;

function filterBookings(selected) {
    filters.forEach(button => button.setAttribute("aria-pressed", button === selected));
    card.hidden = selected !== filters[0] && selected !== filters[cancelled ? 2 : 1];
    document.getElementById("EmptyBookings").hidden = !card.hidden;
}

filters.forEach(button => {
    button.addEventListener("click", () => filterBookings(button));
});

cancelButton.addEventListener("click", () => {
    cancelled = !cancelled;
    bookingStatus.textContent = cancelled ? "I anuluar" : "Rezervim shembull";
    cancelButton.textContent = cancelled ? "Rikthe" : "Anulo";
    filterBookings(filters[0]);
});
