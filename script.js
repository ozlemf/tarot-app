const tarotCards = [
  {
    name: "The Fool",
    meaning: "New beginnings, taking risks, freedom.",
    image: "images/the-fool.jpg",
  },
  {
    name: "The Magician",
    meaning: "Creativity, power, using your potential.",
    image: "images/the-magician.jpg",
  },
  {
    name: "The High Priestess",
    meaning: "Intuition, mystery, inner knowledge.",
    image: "images/the-high-priestess.jpg",
  },
  {
    name: "The Empress",
    meaning: "Abundance, beauty, nurturing energy.",
    image: "images/the-empress.jpg",
  },
  {
    name: "The Emperor",
    meaning: "Authority, structure, leadership.",
    image: "images/the-emperor.jpg",
  },
  {
    name: "The Lovers",
    meaning: "Love, harmony, important choices.",
    image: "images/the-lovers.jpg",
  },
  {
    name: "The Chariot",
    meaning: "Willpower, determination, victory ahead.",
    image: "images/the-chariot.jpg",
  },
  {
    name: "Strength",
    meaning: "Courage, patience, inner power.",
    image: "images/strength.jpg",
  },
  {
    name: "The Hermit",
    meaning: "Wisdom in solitude, inner reflection.",
    image: "images/the-hermit.jpg",
  },
  {
    name: "Wheel of Fortune",
    meaning: "Change, destiny, cycles turning.",
    image: "images/wheel-of-fortune.jpg",
  },
  {
    name: "Justice",
    meaning: "Truth, fairness, consequences.",
    image: "images/justice.jpg",
  },
  {
    name: "The Hanged Man",
    meaning: "Letting go, new perspective, sacrifice.",
    image: "images/the-hanged-man.jpg",
  },
  {
    name: "Death",
    meaning: "Transformation, endings, new phase.",
    image: "images/death.jpg",
  },
  {
    name: "Temperance",
    meaning: "Balance, patience, moderation.",
    image: "images/temperance.jpg",
  },
  {
    name: "The Devil",
    meaning: "Temptation, control, breaking free.",
    image: "images/the-devil.jpg",
  },
  {
    name: "The Tower",
    meaning: "Sudden change, revelation, awakening.",
    image: "images/the-tower.jpg",
  },
  {
    name: "The Star",
    meaning: "Hope, inspiration, spiritual guidance.",
    image: "images/the-star.jpg",
  },
  {
    name: "The Moon",
    meaning: "Dreams, illusions, hidden truths.",
    image: "images/the-moon.jpg",
  },
  {
    name: "The Sun",
    meaning: "Joy, success, positivity.",
    image: "images/the-sun.jpg",
  },
  {
    name: "Judgement",
    meaning: "Rebirth, self-awareness, reflection.",
    image: "images/judgement.jpg",
  },
  {
    name: "The World",
    meaning: "Completion, wholeness, achievement.",
    image: "images/the-world.jpg",
  },
];

const shuffleSound = new Audio("sounds/shuffle.mp3");
const drawBtn = document.getElementById("draw-btn");
const cardsContainer = document.querySelector(".cards");
const resultContainer = document.querySelector(".result");

drawBtn.addEventListener("click", () => {
  const shuffleSound = new Audio("sounds/shuffle.mp3");
  shuffleSound.play();

  // Temizle önceki seçimleri
  cardsContainer.innerHTML = "";
  resultContainer.innerHTML = "";

  // Rastgele 3 farklı kart seç
  const selected = [];
  while (selected.length < 3) {
    const random = tarotCards[Math.floor(Math.random() * tarotCards.length)];
    if (!selected.includes(random)) selected.push(random);
  }

  // Kartları görselle göster
  selected.forEach((card, i) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    const img = document.createElement("img");
    img.src = card.image;
    img.alt = card.name;
    img.classList.add("card-img");

    cardDiv.appendChild(img);
    cardsContainer.appendChild(cardDiv);

    // Kartlar tıklandığında açılıyor
    cardDiv.addEventListener("click", () => {
      cardDiv.classList.add("show");
    });

    // İlk başta hafif yukarıda ve ters, aralıklı açılacak
    setTimeout(() => cardDiv.classList.add("show"), i * 500);
  });

  // Kart anlamlarını Past-Present-Future olarak yazdır
  const meanings = selected
    .map((card, i) => {
      const position = ["Past", "Present", "Future"][i];
      return `💫 <b>${position} - ${card.name}</b>: ${card.meaning}`;
    })
    .join("<br><br>");

  resultContainer.innerHTML = meanings;
});
