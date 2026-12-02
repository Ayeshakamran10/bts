
const birthdayForm = document.getElementById("birthdayForm");
const formBox = document.getElementById("formBox");
const resultBox = document.getElementById("resultBox");

const greeting = document.getElementById("greeting");
const ageText = document.getElementById("age");
const quoteText = document.getElementById("quote");

const newQuoteButton = document.getElementById("newQuote");
const backButton = document.getElementById("backButton");

// BTS inspired birthday messages
const quotes = [
    "You were born to shine. Never let anyone dim your light. Remember, you are your own universe. 💜",

    "Just like BTS says, love yourself. You deserve all the happiness in the world. ✨",

    "Life is a beautiful journey. Keep walking at your own pace and never stop dreaming. 🌸",

    "You are doing amazing, even on the days when you don't realize it. Borahae! 💜",

    "Dream big, smile often, and remember that your story is special. 🌙",

    "No matter how difficult life gets, always remember to love yourself and keep going. 💜",

    "You are not alone. There is always a beautiful reason to keep smiling. ✨",

    "May your new chapter be filled with happiness, laughter, beautiful memories and purple magic! 💜"
];

// Calculate age
function calculateAge(birthDate) {

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}

// Generate random quote
function generateQuote() {

    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    quoteText.textContent = quotes[randomIndex];
}

// Birthday form submission
birthdayForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const userName = document.getElementById("name").value.trim();
    const birthDateValue = document.getElementById("dob").value;

    const birthDate = new Date(birthDateValue + "T00:00:00");
    const today = new Date();

    if (
        !userName ||
        !birthDateValue ||
        Number.isNaN(birthDate.getTime()) ||
        birthDate > today
    ) {
        alert("Please enter a valid name and birth date!");
        return;
    }

    const age = calculateAge(birthDate);

    greeting.textContent = `Happy Birthday, ${userName}! 🎉`;

    ageText.textContent =
        `You are celebrating your ${age}${getOrdinal(age)} birthday!`;

    generateQuote();

    formBox.style.display = "none";
    resultBox.style.display = "block";

});

// Ordinal numbers (1st, 2nd, 3rd...)
function getOrdinal(number) {

    if (number % 100 >= 11 && number % 100 <= 13) {
        return "th";
    }

    switch (number % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}

// Generate another quote
newQuoteButton.addEventListener("click", generateQuote);

// Return to form
backButton.addEventListener("click", function() {

    resultBox.style.display = "none";
    formBox.style.display = "block";

});

// Floating purple hearts
const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");
    heart.textContent = "💜";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration =
        (Math.random() * 4 + 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 800);
