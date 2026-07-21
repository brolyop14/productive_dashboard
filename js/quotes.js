const quoteElement = document.getElementById("quote");

const newQuoteBtn = document.getElementById("new-quote");

const quotes = [
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
  },

  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
  },

  {
    text: "Dream big. Start small. Act now.",
    author: "Robin Sharma",
  },

  {
    text: "Focus on being productive instead of busy.",
    author: "Tim Ferriss",
  },

  {
    text: "Your future is created by what you do today.",
    author: "Robert Kiyosaki",
  },

  {
    text: "Small progress is still progress.",
    author: "Anonymous",
  },

  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },

  {
    text: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery",
  },

  {
    text: "Success doesn't come from motivation. It comes from consistency.",
    author: "Anonymous",
  },

  {
    text: "Stay patient and trust your journey.",
    author: "Anonymous",
  },

  {
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },

  {
    text: "One task at a time. One day at a time.",
    author: "Anonymous",
  },
];

const author = document.createElement("p");

author.id = "quote-author";

document.querySelector(".quote-card").appendChild(author);

function displayQuote() {
  const random = quotes[Math.floor(Math.random() * quotes.length)];

  quoteElement.classList.add("quote-fade");

  setTimeout(() => {
    quoteElement.textContent = `"${random.text}"`;

    author.textContent = `— ${random.author}`;

    quoteElement.classList.remove("quote-fade");
  }, 200);
}

function showDailyQuote() {
  const today = new Date().toDateString();

  const savedDate = localStorage.getItem("quoteDate");

  const savedQuote = localStorage.getItem("dailyQuote");

  if (savedDate === today && savedQuote) {
    const data = JSON.parse(savedQuote);

    quoteElement.textContent = `"${data.text}"`;

    author.textContent = `— ${data.author}`;

    return;
  }

  const random = quotes[Math.floor(Math.random() * quotes.length)];

  localStorage.setItem("quoteDate", today);

  localStorage.setItem("dailyQuote", JSON.stringify(random));

  quoteElement.textContent = `"${random.text}"`;

  author.textContent = `— ${random.author}`;
}

newQuoteBtn.addEventListener("click", displayQuote);

showDailyQuote();
