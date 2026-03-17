// DATA
let cardResults = ["Win", "Fail", "Fail"];

// FLIP FUNCTION
function flipCard(cardElement, index) {

  const backFace = cardElement.querySelector(".card-back");

  const result = cardResults[index];

  backFace.textContent = result;

  if (result === "Win") {
    backFace.style.backgroundColor = "#27ae60"; // green
    backFace.style.color = "white";
  } else {
    backFace.style.backgroundColor = "#e74c3c"; // red
    backFace.style.color = "white";
  }

  cardElement.classList.add("is-flipped");
}

// SHUFFLE
function shuffleArray() {
  cardResults.sort(() => Math.random() - 0.5);
}

// RESET
function resetGame() {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    card.classList.remove("is-flipped");

    const backFace = card.querySelector(".card-back");
    backFace.textContent = "";
    backFace.style.backgroundColor = "white";
    backFace.style.color = "black";
  });

  shuffleArray();
}

// Run when page loads
shuffleArray();