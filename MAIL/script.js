// 1. Lista di email invitati
const invitedEmails = [
  "mario@gmail.com",
  "luigi@gmail.com",
  "peach@gmail.com",
  "toad@gmail.com",
];

// 2. Chiediamo l'email all'utente
const userEmail = prompt("Inserisci la tua email");

// 3. Variabile di controllo
let isInvited = false;

// 4. Ciclo for per confrontare le email
for (let i = 0; i < invitedEmails.length; i++) {
  if (invitedEmails[i] === userEmail) {
    isInvited = true;
  }
}

// 5. Messaggio finale
if (isInvited) {
  console.log("Accesso consentito");
} else {
  console.log("Accesso negato");
}
