// ===== CREEPER INTRO =====
let clicks = 0;
const maxClicks = 3;

const creeper = document.getElementById("creeper");
const intro = document.getElementById("intro-screen");
const site = document.getElementById("main-site");
const introText = document.getElementById("introText");

creeper.addEventListener("click", () => {
    clicks++;
    creeper.classList.add("shake");
    setTimeout(() => creeper.classList.remove("shake"), 300);

    const remaining = maxClicks - clicks;

    if (remaining > 0) {
        introText.textContent =
            remaining === 1
                ? "1 click remaining"
                : `${remaining} clicks remaining`;
    }

    if (clicks === maxClicks) {
        introText.textContent = "💥 BOOM!";
        creeper.classList.add("explode");

        setTimeout(() => {
            intro.style.display = "none";
            site.style.display = "block";
            startTyping();
            revealOnScroll();
        }, 800);
    }
});

// ===== TYPING LOGO =====
const text = "PAVAN KUMAR N";
const typing = document.getElementById("typing-text");
let index = 0;
let typingStarted = false;

function startTyping() {
    if (typingStarted) return;
    typingStarted = true;
    typing.textContent = "";
    typeText();
}

function typeText() {
    if (index < text.length) {
        typing.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 220);
    }
}

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);