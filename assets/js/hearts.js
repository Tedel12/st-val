const canvas = document.getElementById("hearts-canvas");
const ctx = canvas.getContext("2d");

let hearts = [];
const colors = ["#fb7185", "#e11d48", "#fda4af", "rgba(255,255,255,0.6)"];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height - canvas.height;
    this.size = Math.random() * 9 + 15;
    this.speed = Math.random() * 0.6 + 0.3;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  draw() {
    ctx.globalAlpha = this.opacity;
    ctx.font = `${this.size}px serif`;
    ctx.fillStyle = this.color;
    ctx.fillText("❤", this.x, this.y);
    ctx.globalAlpha = 1;
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height) {
      this.y = -20;
      this.x = Math.random() * canvas.width;
    }
  }
}

function createHearts(count = 40) {
  for (let i = 0; i < count; i++) {
    hearts.push(new Heart());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach(heart => {
    heart.update();
    heart.draw();
  });
  requestAnimationFrame(animate);
}

createHearts();
animate();
