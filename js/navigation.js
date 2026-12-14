const mainNav = document.getElementById("main-nav");
const menuToggle = document.createElement("button");
menuToggle.type = "button";
menuToggle.className = "menu-toggle";
menuToggle.setAttribute("aria-controls", mainNav.id);
menuToggle.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`;

function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Mbyll menune" : "Hap menune");
    menuToggle.querySelector("path").setAttribute("d", open
        ? "M5 5L19 19M19 5L5 19"
        : "M3 5H21M3 12H21M3 19H21");
}

setMenuOpen(false);
mainNav.before(menuToggle);

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", event => {
    if (!menuToggle.contains(event.target)) {
        setMenuOpen(false);
    }
});

window.matchMedia("(max-width: 1024px)").addEventListener("change", () => {
    setMenuOpen(false);
});
