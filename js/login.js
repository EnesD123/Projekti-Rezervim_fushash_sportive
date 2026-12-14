const loginForm = document.getElementById("LoginForm");
const emailInput = document.getElementById("LoginEmail");
const passwordInput = document.getElementById("LoginPassword");
const emailError = document.getElementById("EmailError");
const passwordError = document.getElementById("PasswordError");
const loginSuccess = document.getElementById("LoginSuccess");

loginForm.noValidate = true;

loginForm.addEventListener("input", function(){
    loginSuccess.hidden = true;
});

loginForm.addEventListener("submit", function(event){
    event.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    emailInput.removeAttribute("aria-invalid");
    passwordInput.removeAttribute("aria-invalid");
    loginSuccess.hidden = true;

    let isValid = true;

    if(emailInput.value.trim() === ""){
        emailError.textContent = "Ploteso email-in.";
        emailInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }else if(emailInput.validity.typeMismatch){
        emailError.textContent = "Shkruaj nje email te vlefshem, p.sh. emri@example.com.";
        emailInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if(passwordInput.value.trim() === ""){
        passwordError.textContent = "Ploteso password-in.";
        passwordInput.setAttribute("aria-invalid", "true");
        isValid = false;
    }

    if(isValid){
        loginSuccess.hidden = false;
    }else if(emailError.textContent !== ""){
        emailInput.focus();
    }else{
        passwordInput.focus();
    }
});
