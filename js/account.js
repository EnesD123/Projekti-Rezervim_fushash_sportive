const editProfile = document.getElementById("EditProfile");
const profileEditor = document.getElementById("ProfileEditor");
const profileForm = document.getElementById("ProfileForm");
const cancelProfile = document.getElementById("CancelProfile");
const profileName = document.getElementById("ProfileName");
const profileEmail = document.getElementById("ProfileEmail");
const profilePhone = document.getElementById("ProfilePhone");
const nameInput = document.getElementById("ProfileNameInput");
const emailInput = document.getElementById("ProfileEmailInput");
const phoneInput = document.getElementById("ProfilePhoneInput");
const profileError = document.getElementById("ProfileError");
const profileSaved = document.getElementById("ProfileSaved");

function mbyllProfilin(){
    profileEditor.hidden = true;
    editProfile.setAttribute("aria-expanded", "false");
    editProfile.textContent = "Ndrysho profilin";
    editProfile.focus();
}

editProfile.addEventListener("click", function(){
    if(!profileEditor.hidden){
        mbyllProfilin();
        return;
    }

    nameInput.value = profileName.textContent;
    emailInput.value = profileEmail.textContent;
    phoneInput.value = profilePhone.textContent;
    profileError.textContent = "";
    profileSaved.hidden = true;
    profileEditor.hidden = false;
    editProfile.textContent = "Mbyll formularin";
    editProfile.setAttribute("aria-expanded", "true");
    nameInput.focus();
});

cancelProfile.addEventListener("click", mbyllProfilin);

profileForm.addEventListener("submit", function(event){
    event.preventDefault();
    profileError.textContent = "";

    if(nameInput.value.trim() === ""){
        profileError.textContent = "Ploteso emrin.";
        nameInput.focus();
    }else if(emailInput.value.trim() === "" || emailInput.validity.typeMismatch){
        profileError.textContent = "Shkruaj nje email te vlefshem.";
        emailInput.focus();
    }else if(phoneInput.value.trim() === ""){
        profileError.textContent = "Ploteso numrin e telefonit.";
        phoneInput.focus();
    }else{
        profileName.textContent = nameInput.value.trim();
        profileEmail.textContent = emailInput.value.trim();
        profilePhone.textContent = phoneInput.value.trim();
        document.getElementById("ProfileNameTitle").textContent = nameInput.value.trim();
        mbyllProfilin();
        profileSaved.textContent = "Profili demonstrues u perditesua. Ndryshimet nuk ruhen pas rifreskimit.";
        profileSaved.hidden = false;
    }
});
