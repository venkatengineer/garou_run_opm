const garou = document.getElementById("garou");
const obstacle = document.getElementById("obstacle");
const scoreText = document.getElementById("score");
const quoteBox = document.getElementById("quote");

let score = 0;
let alive = true;

// Jump control variables
let jumping = false;
let jumpCount = 0;
const maxJump = 2; // allow double jump

const garouDeadPNG = "dead.jpeg";

// Array of monster obstacle image URLs (direct transparent PNG links)
const monsterImages = [
  "kabuto.jpeg",
  "download.jpeg",
  "seaking.jpeg"
];



// Function to set random monster obstacle
function changeObstacleImage() {
  const randomIndex = Math.floor(Math.random() * monsterImages.length);
  obstacle.style.backgroundImage = `url('${monsterImages[randomIndex]}')`;
}

// Change obstacle image every time it restarts animation
obstacle.addEventListener('animationiteration', () => {
  changeObstacleImage();
});

// Initial call
changeObstacleImage();

const criticismQuotes = [
  "One Frame Man strikes again!",
  "Episode budget? Animators on leave...",
  "Worst animation this year.",
  "Overhyped but underdelivered.",
  "Still waiting for that Saitama punch.",
  "Garou deserved better animation.",
  "Filler frames, filler hype.",
  "Some scenes only had two drawings!"
];

function showRandomQuote() {
  quoteBox.textContent = criticismQuotes[Math.floor(Math.random() * criticismQuotes.length)];
}
let quoteTimer = setInterval(showRandomQuote, 3200);

// Double jump implementation
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && alive) {
    if (jumpCount < maxJump && !garou.classList.contains("jump")) {
      garou.classList.add("jump");
      jumpCount++;
      jumping = true;
      setTimeout(() => {
        garou.classList.remove("jump");
        jumping = false;
        // Reset after landing if on ground
        if (jumpCount === maxJump) jumpCount = 0;
      }, 900); // longer jump duration for easier timing
    }
  }
});

// Score increments slower for balance
setInterval(() => {
  if (alive) {
    score++;
    scoreText.textContent = "Score: " + score;
  }
}, 400);

// Collision detection slower and more forgiving
setInterval(() => {
  const g = garou.getBoundingClientRect();
  const o = obstacle.getBoundingClientRect();

  if (
    g.right > o.left &&
    g.left < o.right &&
    g.bottom > o.top &&
    g.top < o.bottom
  ) {
    alive = false;
    obstacle.style.animation = "none";
    scoreText.textContent = "GAME OVER — Score: " + score;
    garou.src = garouDeadPNG;
    clearInterval(quoteTimer);
    quoteBox.textContent = "Garou is done... but OPM animators are still on break.";
  }
}, 120);
