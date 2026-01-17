let currentSlide = 0;
let musicStarted = false;

const slides = document.querySelectorAll(".slide");
const music = document.getElementById("bg-music");
const muteBtn = document.getElementById("muteBtn");

function nextSlide() {
    slides[currentSlide].classList.remove("active");

    currentSlide++;
    if (currentSlide < slides.length) {
        slides[currentSlide].classList.add("active");
    }

    if (!musicStarted) {
        music.volume = 0.5;
        music.play();
        musicStarted = true;
    }

    // 🎉 Confetti only on final slide
    if (currentSlide === slides.length - 1) {
        launchConfetti();
    }
}

muteBtn.onclick = () => {
    music.muted = !music.muted;
    muteBtn.textContent = music.muted ? "🔇" : "🔊";
};

// 🎊 Confetti function
function launchConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti-piece";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7"][Math.floor(Math.random() * 4)];
        confetti.style.animationDuration = Math.random() * 2 + 3 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}
