const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Mouse position
let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

// Worm setup
const SEGMENTS = 30;
const SEGMENT_LENGTH = 15;
const LEG_LENGTH = 10;

let segments = [];

for (let i = 0; i < SEGMENTS; i++) {
  segments.push({ x: mouse.x, y: mouse.y });
}

function drawLegs(x, y, angle) {
  let offset = Math.PI / 2;
  ctx.strokeStyle = "White";
  ctx.lineWidth = 1;

  for (let i = -1; i <= 1; i += 2) {
    let legAngle = angle + offset * i;
    let lx = x + Math.cos(legAngle) * LEG_LENGTH;
    let ly = y + Math.sin(legAngle) * LEG_LENGTH;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(lx, ly);
    ctx.stroke();
  }
}

function drawWorm() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let target = { x: mouse.x, y: mouse.y };

  for (let i = 0; i < segments.length; i++) {
    let segment = segments[i];

    let dx = target.x - segment.x;
    let dy = target.y - segment.y;
    let angle = Math.atan2(dy, dx);

    segment.x = target.x - Math.cos(angle) * SEGMENT_LENGTH;
    segment.y = target.y - Math.sin(angle) * SEGMENT_LENGTH;

    // Draw body
    ctx.beginPath();
    ctx.arc(segment.x, segment.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "Red";
    ctx.fill();

    // Draw legs
    if (i % 2 === 0) drawLegs(segment.x, segment.y, angle);

    target = segment;
  }

  requestAnimationFrame(drawWorm);
}

drawWorm();

// Resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
