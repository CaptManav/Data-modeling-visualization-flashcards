let flashcards = [];
let currentIndex = 0;

const card = document.getElementById("flashcard");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");

// Flip on click
card.addEventListener("click", () => {
  card.classList.toggle("flip");
});

// Load CSV
fetch("flashcards.csv")
  .then(response => response.text())
  .then(data => {
    const rows = data.split("\n").slice(1);
    flashcards = rows.map(row => {
      const [question, answer] = row.split(",");
      return { question, answer };
    });
    showCard();
  });

function showCard() {
  card.classList.remove("flip");
  questionEl.textContent = flashcards[currentIndex].question;
  answerEl.textContent = flashcards[currentIndex].answer;
}

function nextCard() {
  currentIndex = (currentIndex + 1) % flashcards.length;
  showCard();
}

function prevCard() {
  currentIndex =
    (currentIndex - 1 + flashcards.length) % flashcards.length;
  showCard();
}
