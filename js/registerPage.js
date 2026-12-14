const registerForm = document.getElementById("RegisterForm");

const emri = document.getElementById("EmriInput");
const email = document.getElementById("EmailInput");
const password = document.getElementById("PasswordInput");
const konfirmoPassword = document.getElementById("KonfirmoPasswordInput");

const sporti = document.getElementById("PreferredSport");
const kushtet = document.getElementById("AcceptTerms");

function shfaqGabimin(input, mesazhi) {
    const errorId = input.getAttribute("aria-describedby");
    document.getElementById(errorId).textContent = mesazhi;
    input.setAttribute("aria-invalid", String(Boolean(mesazhi)));
}

const success = document.getElementById("RegisterSuccess");
registerForm.addEventListener("input", () => {
    success.hidden = true;
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fushat = [
        [emri, emri.value.trim() ? "" : "Shkruaj emrin tend."],
        [email, email.validity.valueMissing
            ? "Shkruaj emailin tend."
            : email.validity.typeMismatch ? "Shkruaj nje email te vlefshem." : ""],
        [password, password.value.trim().length >= 8
            ? "" : "Shkruaj nje fjalekalim me te pakten 8 karaktere."],
        [konfirmoPassword, !konfirmoPassword.value
            ? "Konfirmo fjalekalimin."
            : konfirmoPassword.value !== password.value
                ? "Fjalekalimet nuk perputhen."
                : ""],
        [sporti, sporti.value ? "" : "Zgjidh sportin e preferuar."],
        [kushtet, kushtet.checked ? "" : "Duhet t'i pranosh kushtet."]
    ];

    fushat.forEach(([input, mesazhi]) => shfaqGabimin(input, mesazhi));

    const fushaMeGabim = fushat.find(([, mesazhi]) => mesazhi);

    success.hidden = Boolean(fushaMeGabim);
    if (success.hidden) {
        fushaMeGabim[0].focus();
    }
});
