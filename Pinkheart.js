const canvas = document.getElementById("pinkboard");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];
const heartCount = 800;
let revealed = 0; // عدد القلوب التي ظهرت

function drawHeart(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -3, -5, 0);
  ctx.bezierCurveTo(-5, 3, 0, 5, 0, 7);
  ctx.bezierCurveTo(0, 5, 5, 3, 5, 0);
  ctx.bezierCurveTo(5, -3, 0, -3, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function heartShape(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  return { x, y };
}

// تجهيز كل القلوب لكن بدون رسمها مباشرة
for (let i = 0; i < heartCount; i++) {
  const t = Math.random() * Math.PI * 2;
  const pos = heartShape(t);
  hearts.push({
    baseX: canvas.width / 2 + pos.x * 20,
    baseY: canvas.height / 2 + pos.y * 20,
    x: 0,
    y: 0,
    size: Math.random() * 0.6 + 0.4,
    color: "hotpink",
    angle: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.5 + 0.2
  });
}

// رسم تدريجي للقلب
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < revealed; i++) {
    const heart = hearts[i];
    heart.angle += heart.speed * 0.01;
    heart.x = heart.baseX + Math.sin(heart.angle) * 5;
    heart.y = heart.baseY + Math.cos(heart.angle) * 5;
    drawHeart(heart.x, heart.y, heart.size, heart.color);
  }

  // زيادة عدد القلوب تدريجيًا
  if (revealed < hearts.length) {
    revealed += 5; // ← عدديًا: كل إطار يرسم 5 قلوب إضافية
  }

  requestAnimationFrame(animate);
}

animate(); // يبدأ التحريك والرسم التدريجي فورًا