const registerForm = document.getElementById("RegisterForm");

const emri = document.getElementById("EmriInput");
const email = document.getElementById("EmailInput");
const password = document.getElementById("PasswordInput");
const konfirmoPassword = document.getElementById("KonfirmoPasswordInput");

const sportet = [...registerForm.querySelectorAll(
    ".RegisterCheckBoxSection input[type='checkbox']"
)];

function shfaqGabimin(input, mesazhi) {
    const errorId = input.getAttribute("aria-describedby");
    document.getElementById(errorId).textContent = mesazhi;
    input.setAttribute("aria-invalid", String(Boolean(mesazhi)));
}

function validoSportet() {
    const kaSportTeZgjedhur = sportet.some((sporti) => sporti.checked);
    const mesazhi = kaSportTeZgjedhur ? "" : "Zgjidh të paktën një sport.";

    document.getElementById("SportError").textContent = mesazhi;

    sportet.forEach((sporti) => {
        sporti.setAttribute("aria-invalid", String(!kaSportTeZgjedhur));
    });

    return kaSportTeZgjedhur;
}

const success = document.getElementById("RegisterSuccess");
registerForm.addEventListener("input", () => {
    success.hidden = true;
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fushat = [
        [emri, emri.value.trim() ? "" : "Shkruaj emrin tënd."],
        [email, email.validity.valueMissing
            ? "Shkruaj emailin tënd."
            : email.validity.typeMismatch ? "Shkruaj një email të vlefshëm." : ""],
        [password, password.value.trim().length >= 8
            ? "" : "Shkruaj një fjalëkalim me të paktën 8 karaktere."],
        [konfirmoPassword, !konfirmoPassword.value
            ? "Konfirmo fjalëkalimin."
            : konfirmoPassword.value !== password.value
                ? "Fjalëkalimet nuk përputhen."
                : ""]
    ];

    fushat.forEach(([input, mesazhi]) => shfaqGabimin(input, mesazhi));

    const kaSportTeZgjedhur = validoSportet();
    const fushaMeGabim = fushat.find(([, mesazhi]) => mesazhi);

    success.hidden = Boolean(fushaMeGabim || !kaSportTeZgjedhur);
    if (success.hidden) {
        const inputPerFokus = fushaMeGabim ? fushaMeGabim[0] : sportet[0];
        inputPerFokus.focus();
    }
});