document.querySelectorAll('.LoginField input[type="password"]').forEach(input => {
    const wrapper = document.createElement("div");
    wrapper.className = "password-field";
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "password-toggle";
    toggle.setAttribute("aria-controls", input.id);

    function updateToggle() {
        const hidden = input.type === "password";
        const action = hidden ? "Shfaq" : "Fshih";
        toggle.title = action + " " + input.labels[0].textContent;
        toggle.setAttribute("aria-label", toggle.title);
        toggle.innerHTML = `
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                 stroke-linejoin="round" aria-hidden="true">
                ${hidden ? `
                    <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/>
                    <circle cx="12" cy="12" r="3"/>
                ` : `
                    <path d="M3 3L21 21M9 5Q16 3 22 12Q21 14 19 16M6 6Q4 8 2 12Q8 22 17 17M10 10a3 3 0 0 0 4 4"/>
                `}
            </svg>`;
    }

    toggle.addEventListener("click", () => {
        input.type = input.type === "password" ? "text" : "password";
        updateToggle();
    });

    updateToggle();
    input.before(wrapper);
    wrapper.append(input, toggle);
});