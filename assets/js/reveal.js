const buttons = document.querySelectorAll(".reveal-btn");
const overlay = document.getElementById("plush-overlay");
const countdownOverlay = document.getElementById("countdown-overlay");
const countdownNumber = document.getElementById("countdown-number");
const image = document.getElementById("plush-image");

buttons.forEach(btn => {
  btn.addEventListener("click", startReveal);
});

function startReveal() {
  overlay.classList.add("hidden");
  countdownOverlay.classList.remove("hidden");

  let count = 5;
  countdownNumber.textContent = count;

  const interval = setInterval(() => {
    count--;
    countdownNumber.textContent = count;

    if (count === 0) {
      clearInterval(interval);
      revealImage();
    }
  }, 800);
}

function revealImage() {
  countdownOverlay.classList.add("hidden");
  image.classList.remove("blur-xl");
}
