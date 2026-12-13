
let slides = document.querySelectorAll(".slide");
let current = 0;

function nextSlide() {
  if (current >= slides.length - 1) return;

  slides[current].classList.remove("active");
  current++;
  slides[current].classList.add("active");

  tapBlast();
}

/* MUSIC */
function startMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.4;
  music.play().catch(() => {});
}

/* BALLOONS */
const balloonBox = document.getElementById("balloons");

const colors = [
  "#ff4d6d",
  "#ffb703",
  "#c77dff",
  "#4cc9f0",
  "#80ed99",
  "#ff85a1",
  "#f9c74f"
];

function randomBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";

  b.style.color = colors[Math.floor(Math.random() * colors.length)];
  b.style.left = Math.random() * 100 + "vw";
  b.style.top = innerHeight + "px";

  const size = 30 + Math.random() * 30;
  b.style.width = size + "px";
  b.style.height = size * 1.35 + "px";

  b.style.animationDuration = (9 + Math.random() * 7) + "s";

  balloonBox.appendChild(b);

  setTimeout(() => b.remove(), 18000);
}

setInterval(randomBalloon, 1000);

/* CONFETTI */
const c = document.getElementById("confetti");
const ctx = c.getContext("2d");

function resizeCanvas() {
  c.width = innerWidth;
  c.height = innerHeight;
  fireCanvas.width = innerWidth;
  fireCanvas.height = innerHeight;
}

const confettiColors = [
  "#ff3f75",
  "#ffd166",
  "#06d6a0",
  "#4cc9f0",
  "#c77dff",
  "#ff85a1",
  "#ffffff"
];

let confetti = [];

function createConfetti(amount) {
  for (let i = 0; i < amount; i++) {
    confetti.push({
      x: Math.random() * c.width,
      y: -20 - Math.random() * 100,
      r: Math.random() * 5 + 3,
      d: Math.random() * 4 + 2,
      color: confettiColors[
        Math.floor(Math.random() * confettiColors.length)
      ],
      rotation: Math.random() * 360,
      spin: Math.random() * 8 - 4
    });
  }
}

createConfetti(260);

function animateConfetti() {
  ctx.clearRect(0, 0, c.width, c.height);

  confetti.forEach(p => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    ctx.fillStyle = p.color;
    ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r * 1.5);

    ctx.restore();

    p.y += p.d;
    p.x += Math.sin(p.y / 35) * 1.5;
    p.rotation += p.spin;

    if (p.y > c.height + 20) {
      p.y = -20;
      p.x = Math.random() * c.width;
    }
  });

  requestAnimationFrame(animateConfetti);
}

animateConfetti();

/* CONFETTI BLAST */
function confettiBlast() {
  createConfetti(100);
}

/* FIREWORKS */
const fireCanvas = document.getElementById("fireworks");
const fx = fireCanvas.getContext("2d");

let particles = [];

function firework() {
  const x = Math.random() * fireCanvas.width;
  const y = Math.random() * fireCanvas.height * 0.55;

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 65,
      color,
      size: Math.random() * 3 + 1
    });
  }
}

function animateFireworks() {
  fx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);

  particles.forEach(p => {
    fx.globalAlpha = p.life / 65;
    fx.fillStyle = p.color;

    fx.beginPath();
    fx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fx.fill();

    p.x += p.vx;
    p.y += p.vy;

    p.vy += 0.035;
    p.life--;
  });

  particles = particles.filter(p => p.life > 0);

  fx.globalAlpha = 1;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

setInterval(firework, 2200);

/* TAP BLAST */
function tapBlast() {
  for (let i = 0; i < 12; i++) {
    randomBalloon();
  }

  confettiBlast();
  firework();
}

/* RESIZE */
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
