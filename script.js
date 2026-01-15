const text =
  "I know I made a mistake, and I truly regret it. I never meant to hurt you.";

let index = 0;
const speed = 45;
const typewriter = document.getElementById("typewriter");

function typeEffect() {
  if (index < text.length) {
    typewriter.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  }
}

window.onload = typeEffect;

function thinking() {
  const response = document.getElementById("response");
  response.innerText = "Take your time. I respect your feelings 🤍";
  response.classList.add("show");
}

function forgive() {
  const response = document.getElementById("response");
  response.innerText = "Thank you for giving me a chance 🌱";
  response.classList.add("show");
}
