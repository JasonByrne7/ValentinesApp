let noClickCount = 0;

// Loading screen fade-out
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");
    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 3000);
    }
});

// User clicks Play Music once
function playMusic() {
    const audio = document.getElementById("bg-music");
    if (audio) {
        audio.volume = 1;
        audio.play().then(() => {
            localStorage.setItem("musicOn", "true");
            localStorage.setItem("musicTime", audio.currentTime);
        });
    }
}

// Restore music on every page WITHOUT restarting
window.addEventListener("DOMContentLoaded", () => {
    const audio = document.getElementById("bg-music");

    if (localStorage.getItem("musicOn") === "true" && audio) {
        const savedTime = parseFloat(localStorage.getItem("musicTime")) || 0;

        // Wait until metadata loads so we know the duration
        audio.addEventListener("loadedmetadata", () => {

            // If saved time is LESS than duration → resume
            if (savedTime < audio.duration) {
                audio.currentTime = savedTime;
            } 
            // If saved time is BEYOND duration → start fresh (prevents silence)
            else {
                audio.currentTime = 0;
            }

            audio.volume = 1;
            audio.play().catch(() => {});
        });

        // Keep saving progress as the song plays
        audio.addEventListener("timeupdate", () => {
            localStorage.setItem("musicTime", audio.currentTime);
        });
    }

    // Runaway button logic
    const noBtn = document.getElementById("noBtn");
    const message = document.getElementById("message");

    const loveText = document.querySelector(".love-text");
    if (loveText) {
        typeWriter(loveText);
        createSparkles();
    }

    if (!noBtn) return;

    noBtn.addEventListener("mouseover", () => {
        runAway(noBtn);
    });

    noBtn.addEventListener("click", () => {
        noClickCount++;

        if (noClickCount < 3) {
            message.textContent = "nuhhh uhhhhh click yes 😏";
            runAway(noBtn);
        } else {
            message.textContent = "Fineee, you clearly want to say yes 💖";
            setTimeout(() => {
                window.location.href = "love.html";
            }, 1500);
        }
    });
});

// Runaway button movement
function runAway(button) {
    const container = button.closest(".container");
    const rect = container.getBoundingClientRect();
    const btnRect = button.getBoundingClientRect();

    const maxX = rect.width - btnRect.width - 20;
    const maxY = rect.height - btnRect.height - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.position = "absolute";
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
}

// Typewriter effect
function typeWriter(element) {
    const text = element.innerHTML;
    element.innerHTML = "";
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 40);
        }
    }
    type();
}

// Sparkles animation
function createSparkles() {
    setInterval(() => {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.animationDuration = 2 + Math.random() * 2 + "s";
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 4000);
    }, 300);
}