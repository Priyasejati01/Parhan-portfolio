// 1. Efek 3D Tilt & Glare pada Lanyard ID Card
const idCard = document.getElementById('id-card');
const cardGlare = document.getElementById('card-glare');

if (idCard && cardGlare) {
  idCard.addEventListener('mousemove', (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -14;
    const rotateY = ((x - centerX) / centerX) * 14;

    idCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;
    cardGlare.style.opacity = '1';
    cardGlare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.22), transparent 65%)`;
  });

  idCard.addEventListener('mouseleave', () => {
    idCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    cardGlare.style.opacity = '0';
  });
}

// 2. Efek Partikel Sparkle Halus di Background
const canvas = document.getElementById('sparkle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 42;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Sparkle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.8 + 0.5;
    this.speedY = -(Math.random() * 0.25 + 0.08);
    this.alpha = Math.random() * 0.6 + 0.1;
    this.alphaChange = (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
  }

  update() {
    this.y += this.speedY;
    this.alpha += this.alphaChange;

    if (this.alpha <= 0.08 || this.alpha >= 0.75) {
      this.alphaChange *= -1;
    }

    if (this.y < -10) {
      this.y = canvas.height + 10;
      this.x = Math.random() * canvas.width;
    }
  }

  draw() {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(125, 211, 252, ${this.alpha})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#38bdf8';
    ctx.fill();
    ctx.restore();
  }
}

function initSparkles() {
  resizeCanvas();
  particles = Array.from({ length: particleCount }, () => new Sparkle());
}

function animateSparkles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateSparkles);
}

window.addEventListener('resize', resizeCanvas);
initSparkles();
animateSparkles();