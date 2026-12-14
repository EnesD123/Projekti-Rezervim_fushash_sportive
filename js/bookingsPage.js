const filters = document.querySelectorAll(".TabsTextSection button");
const bookingList = document.getElementById("BookingList");
const bookingModel = bookingList.querySelector(".CardsSectionContainer").cloneNode(true);
const emptyBookings = document.getElementById("EmptyBookings");
const bookingForm = document.getElementById("BookingForm");
const bookingField = document.getElementById("BookingField");
const bookingSport = document.getElementById("BookingSport");
const bookingDate = document.getElementById("BookingDate");
const bookingTime = document.getElementById("BookingTime");
const bookingDuration = document.getElementById("BookingDuration");
const bookingError = document.getElementById("BookingError");
const bookingSummary = document.getElementById("BookingSummary");
let selectedFilter = "all";

const fushat = {
    futboll: {emri: "Arena e Futbollit", sporti: "Futboll", vendi: "Prishtine, Kosove", cmimi: 30, foto: "football.jpg"},
    basketboll: {emri: "Qendra e Basketbollit", sporti: "Basketboll", vendi: "Prizren, Kosove", cmimi: 20, foto: "basketball.jpg"},
    tenis: {emri: "Klubi i Tenisit", sporti: "Tenis", vendi: "Peje, Kosove", cmimi: 15, foto: "tennis.jpg"}
};

function dataSot(){
    const sot = new Date();
    const muaji = String(sot.getMonth() + 1).padStart(2, "0");
    const dita = String(sot.getDate()).padStart(2, "0");
    return sot.getFullYear() + "-" + muaji + "-" + dita;
}

bookingDate.min = dataSot();

function filterBookings(filter){
    selectedFilter = filter;
    let visible = 0;

    filters.forEach(function(button){
        button.setAttribute("aria-pressed", button.dataset.filter === filter);
    });

    bookingList.querySelectorAll(".CardsSectionContainer").forEach(function(card){
        card.hidden = filter !== "all" && card.dataset.status !== filter;
        if(!card.hidden){
            visible++;
        }
    });

    emptyBookings.hidden = visible > 0;
}

filters.forEach(function(button){
    button.addEventListener("click", function(){
        filterBookings(button.dataset.filter);
    });
});

bookingList.addEventListener("click", function(event){
    const button = event.target.closest(".bookingButton");
    if(!button){
        return;
    }

    const card = button.closest(".CardsSectionContainer");
    const cancelled = card.dataset.status === "active";
    card.dataset.status = cancelled ? "cancelled" : "active";
    card.querySelector(".BookingStatus").textContent = cancelled ? "I anuluar" : "Rezervim demonstrues";
    button.textContent = cancelled ? "Rikthe" : "Anulo";
    filterBookings(selectedFilter);
});

bookingField.addEventListener("change", function(){
    bookingSport.value = bookingField.value;
});

bookingForm.addEventListener("input", function(){
    bookingSummary.hidden = true;
});

function gabimRezervimi(input, mesazhi){
    bookingError.textContent = mesazhi;
    input.setAttribute("aria-invalid", "true");
    input.focus();
}

bookingForm.addEventListener("submit", function(event){
    event.preventDefault();
    bookingError.textContent = "";
    bookingSummary.hidden = true;
    bookingDate.min = dataSot();
    bookingForm.querySelectorAll("input, select").forEach(function(input){
        input.removeAttribute("aria-invalid");
    });

    const kohezgjatja = Number(bookingDuration.value);

    if(!bookingField.value){
        gabimRezervimi(bookingField, "Zgjidh fushen.");
    }else if(!bookingSport.value){
        gabimRezervimi(bookingSport, "Zgjidh sportin.");
    }else if(bookingSport.value !== bookingField.value){
        gabimRezervimi(bookingSport, "Sporti duhet te perputhet me fushen e zgjedhur.");
    }else if(!bookingDate.value){
        gabimRezervimi(bookingDate, "Zgjidh daten.");
    }else if(bookingDate.value < dataSot()){
        gabimRezervimi(bookingDate, "Data nuk mund te jete ne te kaluaren.");
    }else if(!bookingTime.value){
        gabimRezervimi(bookingTime, "Zgjidh oren.");
    }else if(new Date(bookingDate.value + "T" + bookingTime.value) < new Date()){
        gabimRezervimi(bookingTime, "Ora e rezervimit nuk mund te jete ne te kaluaren.");
    }else if(!bookingDuration.value || !Number.isFinite(kohezgjatja) || kohezgjatja <= 0){
        gabimRezervimi(bookingDuration, "Kohezgjatja duhet te jete numer pozitiv.");
    }else{
        const fusha = fushat[bookingField.value];
        const data = bookingDate.value.split("-").reverse().join(".");
        const cmimi = (fusha.cmimi * kohezgjatja).toFixed(2);
        const card = bookingModel.cloneNode(true);

        card.querySelector("h3").textContent = fusha.emri;
        card.querySelector(".sport-label").textContent = fusha.sporti;
        card.querySelector(".field-location").textContent = fusha.vendi;
        card.querySelector("img").src = "assets/images/" + fusha.foto;
        card.querySelector("img").alt = "Foto ilustruese per " + fusha.sporti.toLowerCase();
        card.querySelector(".BookingStatus").textContent = "Rezervim demonstrues";
        card.querySelector(".BookingDate").textContent = "Data: " + data;
        card.querySelector(".BookingTime").textContent = "Ora: " + bookingTime.value;
        card.querySelector(".BookingDuration").textContent = "Kohezgjatja: " + kohezgjatja + " ore";
        card.querySelector(".field-price strong").textContent = cmimi + " €";
        bookingList.appendChild(card);
        filterBookings("all");

        bookingSummary.textContent = "U shtua rezervimi demonstrues: " + fusha.emri + " | " + fusha.sporti + " | " + data + " ne " + bookingTime.value + " | " + kohezgjatja + " ore | " + cmimi + " € gjithsej.";
        bookingSummary.hidden = false;
    }
});
