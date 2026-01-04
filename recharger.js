
import { recharger } from "../services/rechargerService.js";

const btnRecharger = document.getElementById("btnRecharger");
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const message = document.getElementById("message");
const selectCarte = document.getElementById("selectCarte");

if (!currentUser) {
    window.location.href = "/src/View/login.html";
}


if (currentUser.cards && currentUser.cards.length > 0) {
    currentUser.cards.forEach(carte => {
        const option = document.createElement("option");
        option.value = carte.id;
        option.textContent = carte.label + " - " + carte.balance + " DH";
        selectCarte.appendChild(option);
    });
} else {
    const option = document.createElement("option");
    option.textContent = "Aucune carte disponible";
    option.disabled = true;
    selectCarte.appendChild(option);
}

btnRecharger.addEventListener("click", () => {
    const montant = parseFloat(document.getElementById("montant").value);
    const idCarteCible = selectCarte.value;

    if (!montant || montant <= 0) {
        message.textContent = "Saisissez un montant valide";
        message.style.color = "red";
        return;
    }

   recharger(currentUser, montant, idCarteCible)
    .then(() => {
        message.textContent = "Recharge effectuée avec succès";
        message.style.color = "green";
        document.getElementById("montant").value = ""; 
    })
    .catch((err) => {
        message.textContent = err;
        message.style.color = "red";
    });

});
