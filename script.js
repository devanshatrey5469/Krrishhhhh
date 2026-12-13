let slides = document.querySelectorAll(".slide");
let current = 0;

/* SLIDES */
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
"#e8a1b5",
"#d8b4d8",
"#f2d0a7",
"#b8c9df",
"#e6b9c8"
];

function randomBalloon() {
const b = document.createElement("div");
b.className = "balloon";

b.style.color = colors[Math.floor(Math.random() * colors.length)];
b.style.left = Math.random() * 100 + "vw";
b.style.top = innerHeight + "px";

const size = 30 + Math.random() * 20;

b.style.width = size + "px";
b.style.height = size * 1.35 + "px";
b.style.animationDuration = (12 + Math.random() * 5) + "s";

balloonBox.appendChild(b);

setTimeout(() => b.remove(), 18000);
}

/* SLOW BALLOON FLOW */
setInterval(randomBalloon, 2200);

/* CANVAS SETUP */
const c = document.getElementById("confetti");
const ctx = c.getContext("2d");

const fireCanvas = document.getElementById("fireworks");
const fx = fireCanvas.getContext("2d");

function resizeCanvas() {
c.width = innerWidth;
c.height = innerHeight;

fireCanvas.width = innerWidth;
fireCanvas.height = innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* SOFT PASTEL CONFETTI */
const confettiColors = [
"#f4c2d0",
"#e8b4c8",
"#dfc4e8",
"#f5dfb5",
"#d5c4e0"
];

let confetti = [];

function createConfetti(amount) {
for (let i = 0; i < amount; i++) {
confetti.push({
x: Math.random() * c.width,
y: -20 - Math.random() * 100,
r: Math.random() * 3 + 2,
speed: Math.random() * 1.5 + 0.7,
color: confettiColors[
Math.floor(Math.random() * confettiColors.length)
],
rotation: Math.random() * 360,
spin: Math.random() * 3 - 1.5
});
}
}

/* INITIAL CONFETTI */
createConfetti(55);

/* CONFETTI ANIMATION */
function animateConfetti() {
ctx.clearRect(0, 0, c.width, c.height);

confetti.forEach(p => {
ctx.save();

ctx.translate(p.x, p.y);
ctx.rotate(p.rotation * Math.PI / 180);

ctx.globalAlpha = 0.75;
ctx.fillStyle = p.color;

ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);

ctx.restore();

p.y += p.speed;
p.x += Math.sin(p.y / 50) * 0.5;
p.rotation += p.spin;

if (p.y > c.height + 10) {
  p.y = -10;
  p.x = Math.random() * c.width;
}

});

ctx.globalAlpha = 1;

requestAnimationFrame(animateConfetti);
}

animateConfetti();

/* SMALL CONFETTI BURST */
function confettiBlast() {
createConfetti(18);
}

/* FIREWORKS */
let particles = [];

function firework() {
const x = Math.random() * fireCanvas.width;
const y = Math.random() * fireCanvas.height * 0.45;

const color = colors[
Math.floor(Math.random() * colors.length)
];

for (let i = 0; i < 35; i++) {
const angle = Math.random() * Math.PI * 2;
const speed = Math.random() * 3 + 1;

particles.push({
  x: x,
  y: y,
  vx: Math.cos(angle) * speed,
  vy: Math.sin(angle) * speed,
  life: 55,
  color: color,
  size: Math.random() * 2 + 1
});

}
}

/* FIREWORK ANIMATION */
function animateFireworks() {
fx.clearRect(0, 0, fireCanvas.width, fireCanvas.height);

particles.forEach(p => {
fx.globalAlpha = p.life / 55;
fx.fillStyle = p.color;

fx.beginPath();
fx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
fx.fill();

p.x += p.vx;
p.y += p.vy;

p.vy += 0.025;
p.life--;

});

particles = particles.filter(p => p.life > 0);

fx.globalAlpha = 1;

requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* OCCASIONAL FIREWORKS */
setInterval(firework, 4500);

/* BUTTON BLAST */
function tapBlast() {
for (let i = 0; i < 5; i++) {
randomBalloon();
}

confettiBlast();
firework();
}