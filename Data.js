const users = [
  {
    id: 1,
    nom: "Zineb",
    email: "zineb@ewallet.com",
    password: "12345",
    balance: 5420.50,
    cards: [
        { id: "c1", label: "Visa Principale", balance: 5000 },
        { id: "c2", label: "carte Shopping", balance: 420.50 }
    ],
    transactions: [
      { id: 1, date: "2025-12-20", description: "Recharge compte", type: "+", montant: 1000 },
      { id: 2, date: "2025-12-22", description: "Paiement facture", type: "-", montant: -250 },
      { id: 3, date: "2025-12-23", description: "Transfert reçu", type: "+", montant: 500 },
      { id: 4, date: "2025-12-24", description: "Achat en ligne", type: "-", montant: -120.50 }
    ]
  },
  {
    id: 2,
    nom: "Hamza",
    email: "hamza@ewallet.com",
    password: "azerty",
    balance: 3250.00,
    cards: [
        { id: "c3", label: "Visa Hamza", balance: 3250.00 }
    ],
    transactions: [
      { id: 1, date: "2025-12-18", description: "Recharge initiale", type: "+", montant: 2000 },
      { id: 2, date: "2025-12-21", description: "Transfert envoyé", type: "-", montant: -500 },
      { id: 3, date: "2025-12-23", description: "Recharge", type: "+", montant: 1500 },
      { id: 4, date: "2025-12-24", description: "Paiement restaurant", type: "-", montant: -250 }
    ]
  },
  {
    id: 3,
    nom: "Youssef",
    email: "youssef@ewallet.com",
    password: "password",
    balance: 8750.75,
    transactions: [
      { id: 1, date: "2025-12-15", description: "Dépôt initial", type: "+", montant: 5000 },
      { id: 2, date: "2025-12-19", description: "Recharge", type: "+", montant: 3000 },
      { id: 3, date: "2025-12-22", description: "Achat électronique", type: "-", montant: -450 },
      { id: 4, date: "2025-12-24", description: "Paiement parking", type: "-", montant: -30.25 }
    ]
  }
];

function findUser(email,password){
     let user=null;
     user=users.find((u => u.email === email && u.password === password));
     return user;
}

function findUserByEmail(email) {
    const localUsers = JSON.parse(sessionStorage.getItem("users")) || users;
    return localUsers.find(u => u.email === email);
}


function findCardById(user, cardId) {
    if (!user || !user.cards) return null;
    return user.cards.find(card => card.id === cardId);
}
export {findUser,findUserByEmail,findCardById}