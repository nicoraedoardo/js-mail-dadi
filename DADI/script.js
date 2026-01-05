// 1. Generiamo i numeri casuali da 1 a 6
const playerNumber = Math.floor(Math.random() * 6) + 1;
const computerNumber = Math.floor(Math.random() * 6) + 1;

// 2. Stampiamo i numeri
console.log("Giocatore:", playerNumber);
console.log("Computer:", computerNumber);

// 3. Confrontiamo i risultati
if (playerNumber > computerNumber) {
  console.log("Ha vinto il giocatore 🎉");
} else if (computerNumber > playerNumber) {
  console.log("Ha vinto il computer 🤖");
} else {
  console.log("Pareggio 🤝");
}
