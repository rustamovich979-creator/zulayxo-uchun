
const screens = document.querySelectorAll(".screen");

function nextScreen(number) {
    screens.forEach(screen => screen.classList.remove("active"));

    document.getElementById("screen" + number)
        .classList.add("active");
}

function restartStory() {
    document.getElementById("envelope")?.classList.remove("open");
    nextScreen(1);
}

function openLetter() {
    const envelope = document.querySelector(".envelope");
    const letter = document.getElementById("letterText");
    const hint = document.getElementById("letterHint");
    const next = document.getElementById("nextLetter");

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {
        letter.style.display = "block";
        hint.style.display = "none";
        next.hidden = false;
    }, 700);
}

// Yulduzli osmon
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = Array.from({ length: 180 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2,
        alpha: Math.random()
    }));
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.alpha += (Math.random() - .5) * .04;
        star.alpha = Math.max(.2, Math.min(1, star.alpha));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
        ctx.fill();
    });

    requestAnimationFrame(animateStars);
}

resizeCanvas();
animateStars();

window.addEventListener("resize", resizeCanvas);

// Atirgul barglari
function createPetal() {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.textContent = "✿";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 18) + "px";
    petal.style.animationDuration = (5 + Math.random() * 6) + "s";

    document.getElementById("petals").appendChild(petal);

    setTimeout(() => petal.remove(), 11000);
}

setInterval(createPetal, 350);
