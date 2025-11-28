// ------ 背景星空動畫 ------
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

function initStars() {
    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.2
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
}

function animate() {
    drawStars();
    requestAnimationFrame(animate);
}

initStars();
animate();

// ------ 按鈕互動 ------
const btn = document.getElementById("funBtn");
const msg = document.getElementById("message");

const funnyTexts = [
    "你按了？真的假的 😂",
    "你再按一次看看？😏",
    "你是不是很無聊哈哈哈XDD",
    "欸你這樣我會害羞啦 （逃）💨",
    "好啦…你很可愛可以一直按（喂）🤣"
];

btn.addEventListener("click", () => {
    const random = Math.floor(Math.random() * funnyTexts.length);
    msg.textContent = funnyTexts[random];
});
