function checkRecharge(montant) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (montant < 10000) {
                resolve("Recharge réussie !");
            } else {
                reject("Montant trop élevé");
            }
        }, 1000);
    });
}

function updateSolde(user, idCarteCible, montant) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const carte = findCardById(user, idCarteCible);

            if (carte && montant > 0) {
                user.balance += montant;
                carte.balance += montant;
                resolve("Balance rechargée");
            } else {
                reject("Carte introuvable ou montant incorrect");
            }
        }, 1000);
    });
}

function addtransaction(user, montant) {
    return new Promise((resolve) => {
        setTimeout(() => {
            user.transactions.push({
                id: Date.now(),
                date: new Date().toLocaleDateString(),
                description: "Recharge compte",
                type: "+",
                montant: montant
            });

            sessionStorage.setItem("currentUser", JSON.stringify(user));
            resolve("Transaction enregistrée");
        }, 1000);
    });
}

async function recharger(user, amount, idCarteCible) {
    const message1 = await checkRecharge(amount);
    console.log(message1);

    const message2 = await updateSolde(user, idCarteCible, amount);
    console.log(message2);

    const message3 = await addtransaction(user, amount);
    console.log(message3);
     return "Recharge terminée";
}

export { recharger };
