
const stars = document.getElementById("stars");
const confettiContainer = document.getElementById("confetti");

// ESTRELAS

for (let i = 0; i < 75; i++) {
    const star = document.createElement("span");

    star.classList.add("star");
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = Math.random() * 12 + 5 + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// CONFETES

const colors = [
    "#ff4cc8",
    "#ffe66e",
    "#45e7ff",
    "#a879ff",
    "#65ff9a",
    "#ffffff"
];

function createConfetti() {
    const piece = document.createElement("div");

    piece.classList.add("confetti");

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration =
        Math.random() * 3 + 3 + "s";

    piece.style.width = Math.random() * 8 + 4 + "px";
    piece.style.height = Math.random() * 8 + 4 + "px";

    confettiContainer.appendChild(piece);

    setTimeout(() => {
        piece.remove();
    }, 6500);
}

setInterval(createConfetti, 160);
