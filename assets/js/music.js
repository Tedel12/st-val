const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicToggle");

let isPlaying = false;

btn.addEventListener("click", () => {
  if (!isPlaying) {
    music.play();
    btn.textContent = "Arrêter la musique";
  } else {
    music.pause();
    btn.textContent = "Musique";
  }
  isPlaying = !isPlaying;
});
