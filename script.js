// Screens flow
setTimeout(() => {
  document.getElementById("screen1").classList.add("hidden");
  document.getElementById("screen2").classList.remove("hidden");
}, 3000);

setTimeout(() => {
  document.getElementById("screen2").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");
  startGame();
}, 6000);

// Game logic
const board = document.getElementById("board");
const wish = document.getElementById("wish");
const emojis = ["🎂","🎉","🎈","🎁","🍫","🥳","🌟","💖"];
let cards = [...emojis, ...emojis];
let flipped = [];
let matched = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startGame() {
  board.innerHTML = "";
  cards = shuffle(cards);
  cards.forEach((emoji, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = emoji;
    card.dataset.index = index;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

function flipCard() {
  if (flipped.length < 2 && !this.classList.contains("flipped")) {
    this.classList.add("flipped");
    this.textContent = this.dataset.value;
    flipped.push(this);

    if (flipped.length === 2) {
      setTimeout(checkMatch, 800);
    }
  }
}

function checkMatch() {
  const [card1, card2] = flipped;
  if (card1.dataset.value === card2.dataset.value) {
    matched += 2;
  } else {
    card1.classList.remove("flipped");
    card2.classList.remove("flipped");
    card1.textContent = "";
    card2.textContent = "";
  }
  flipped = [];

  if (matched === cards.length) {
    showWish();
  }
}

function showWish() {
  wish.classList.remove("hidden");
  for (let i = 0; i < 20; i++) {
    createFalling("❤️");
    createFalling("🎂");
  }
}

function createFalling(symbol) {
  const elem = document.createElement("div");
  elem.classList.add("fall");
  elem.textContent = symbol;
  elem.style.left = Math.random() * window.innerWidth + "px";
  document.body.appendChild(elem);
  setTimeout(() => elem.remove(), 3000);
}