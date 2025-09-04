const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "Why did the web developer go broke? Because he cashed out.",
    "I would tell you a UDP joke, but you might not get it.",
    "There are 10 types of people in the world: those who understand binary, and those who don't.",
    "What's the object-oriented way to become wealthy? Inheritance.",
    "Why was the JavaScript developer sad? Because he didn't Node how to Express himself.",
    "A SQL query goes into a bar, walks up to two tables, and asks, 'Can I join you?'",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem."
];

const jokeText = document.getElementById('joke-text');
const jokeButton = document.getElementById('joke-button');

function displayRandomJoke() {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    jokeText.textContent = jokes[randomIndex];
}

jokeButton.addEventListener('click', displayRandomJoke);

// Display a joke on initial load
displayRandomJoke();
