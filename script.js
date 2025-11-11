const messages = [
  "You’re growing up so fast and shining brighter every day! 🌟",
  "You deserve a day full of laughter, cake, and magic! 🎂🦄",
  "Keep smiling and chasing your dreams, little star! 💕🌈",
  "Someone loves you sooo much — guess who? 😘💖",
  "Nine is fine! 😄 Hope your birthday is as amazing and colorful as you are!",
  "Wishing my wonderful cousin a very Happy 9th Birthday! You make everyone smile just by being you. 💖"
];

let msgIndex = 0;

function showMessage() {
  const messageBox = document.getElementById("message");
  messageBox.innerHTML = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;
  
  popHearts(); 
}

function releaseBalloons() {
  for (let i = 0; i < 8; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.innerHTML = ["🎈", "🎀", "💖", "🌸", "🦄", "🎁", "🌟", "🍭", "🍬", "🍫", "🌈"][Math.floor(Math.random() * 11)];
    balloon.style.left = Math.random() * 90 + "vw";
    balloon.style.animationDuration = (3 + Math.random() * 4) + "s";
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 6000);
  }
}

function throwConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.innerHTML = ["🎉", "🎀", "👑", "🦄"][Math.floor(Math.random() * 4)];
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "0";
    confetti.style.fontSize = (Math.random() * 24 + 20) + "px";
    confetti.style.animation = "drop 3s linear forwards";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
  }
  document.getElementById("message").innerHTML =
    "🎊 Yay! Confetti party for the birthday princess! 👑💖";
    
  popHearts(); 
}

// Add drop animation dynamically
const style = document.createElement("style");
style.innerHTML = `
  @keyframes drop {
    to { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Secret Gift Popup
function openGift() {
  const popup = document.getElementById("popup");
  popup.style.display = "flex";

  const starContainer = document.getElementById("stars");
  starContainer.innerHTML = "";

  for (let i = 0; i < 15; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.innerHTML = "✨";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDuration = (2 + Math.random() * 2) + "s";
    starContainer.appendChild(star);
  }

  popHearts(); 
}

function closeGift() {
  document.getElementById("popup").style.display = "none";
}

function popHearts() {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️"; // You can also use 💖💗💘 for variety
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 90 + "vw";
    heart.style.top = Math.random() * 80 + "vh";
    heart.style.fontSize = (Math.random() * 24 + 20) + "px";
    heart.style.zIndex = 9999;
    heart.style.pointerEvents = "none"; // so you can still click buttons
    heart.style.opacity = 1;
    
    document.body.appendChild(heart);

    // Animate floating up
    let move = 0;
    const float = setInterval(() => {
      move += 2;
      heart.style.transform = `translateY(-${move}px) rotate(${move*2}deg)`;
      heart.style.opacity -= 0.02;
      if (heart.style.opacity <= 0) {
        clearInterval(float);
        heart.remove();
      }
    }, 20);
  }
}

function showTopCandles() {
  const candleContainer = document.getElementById("candles-top");
  candleContainer.innerHTML = ""; // Clear previous candles

  const colors = ["#FFD700", "#FF69B4", "#A890FE", "#FFB6C1", "#00CED1"]; // colorful flames

  for (let i = 0; i < 9; i++) {
    const candle = document.createElement("div");
    candle.classList.add("candle");

    // Random flame color
    const flameColor = colors[Math.floor(Math.random() * colors.length)];
    candle.style.setProperty('--flame-color', flameColor);

    // Random flicker animation speed
    const speed = 0.1 + Math.random() * 0.3;
    candle.querySelector ? candle.querySelector('::before') : null; // pseudo cannot be accessed in JS, we'll handle in CSS below

    // Make flame clickable to blow it out
    candle.addEventListener("click", () => {
      candle.remove();
      popHearts();
      checkAllBlownTop();
    });

    candleContainer.appendChild(candle);
  }
}



