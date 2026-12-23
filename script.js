
/* =========================================
   ABOUT US SLIDESHOW
========================================= */

const aboutImages = [
    "assets/images/37.jpg",
    "assets/images/27.jpg",
    "assets/images/36.jpg",
    "assets/images/34.jpg",
    "assets/images/42.jpg",
    "assets/images/28.jpg",
    "assets/images/45.jpg",
    "assets/images/46.jpg"
];

const aboutSlideshow = document.getElementById("aboutSlideshow");
const aboutCounter = document.getElementById("aboutCounter");

let currentAboutImage = 0;

if (aboutSlideshow) {
    setInterval(() => {
        aboutSlideshow.style.opacity = "0";

        setTimeout(() => {
            currentAboutImage = (currentAboutImage + 1) % aboutImages.length;

            aboutSlideshow.src = aboutImages[currentAboutImage];

            if (aboutCounter) {
                aboutCounter.textContent =
                    String(currentAboutImage + 1).padStart(2, "0") +
                    " / " +
                    String(aboutImages.length).padStart(2, "0");
            }

            aboutSlideshow.style.opacity = "1";
        }, 400);
    }, 3000);
}


/* =========================================
   CONTINUOUS MEMORY STRIPS
========================================= */

document.querySelectorAll(".memory-strip").forEach((strip) => {
    const originalImages = Array.from(strip.children);

    originalImages.forEach((image) => {
        const duplicate = image.cloneNode(true);
        duplicate.setAttribute("aria-hidden", "true");
        strip.appendChild(duplicate);
    });
});


/* =========================================
   MUSIC PLAYER
========================================= */

const audio = document.getElementById("anniversaryAudio");
const musicToggle = document.getElementById("musicToggle");
const equalizer = document.getElementById("equalizer");

if (audio && musicToggle) {
    musicToggle.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
                musicToggle.textContent = "Ⅱ";
                musicToggle.setAttribute("aria-label", "Pause music");

                if (equalizer) {
                    equalizer.classList.add("playing");
                }
            } catch (error) {
                console.log("Music could not be played:", error);
            }
        } else {
            audio.pause();
            musicToggle.textContent = "▶";
            musicToggle.setAttribute("aria-label", "Play music");

            if (equalizer) {
                equalizer.classList.remove("playing");
            }
        }
    });

    audio.addEventListener("ended", () => {
        musicToggle.textContent = "▶";
        musicToggle.setAttribute("aria-label", "Play music");

        if (equalizer) {
            equalizer.classList.remove("playing");
        }
    });
}


/* =========================================
   LETTER MODAL
========================================= */

const letterModal = document.getElementById("letterModal");
const openLetter = document.getElementById("openLetter");

if (letterModal && openLetter) {
    openLetter.addEventListener("click", () => {
        letterModal.classList.add("active");
    });
}


/* =========================================
   REASONS / JAR MODALS
========================================= */

const jarModal = document.getElementById("jarModal");
const jarModalTitle = document.getElementById("jarModalTitle");
const jarModalMessage = document.getElementById("jarModalMessage");

document.querySelectorAll(".jar").forEach((jar) => {
    jar.addEventListener("click", () => {
        if (!jarModal || !jarModalTitle || !jarModalMessage) {
            return;
        }

        jarModalTitle.textContent = jar.dataset.title;
        jarModalMessage.textContent = jar.dataset.message;

        jarModal.classList.add("active");
    });
});


/* =========================================
   CLOSE MODALS
========================================= */

document.querySelectorAll(".modal-close").forEach((button) => {
    button.addEventListener("click", () => {
        button.closest(".modal").classList.remove("active");
    });
});

document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal.active").forEach((modal) => {
            modal.classList.remove("active");
        });
    }
});


/* =========================================
   QUESTION PAGE
========================================= */

const questionText = document.getElementById("questionText");
const questionSubtitle = document.getElementById("questionSubtitle");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const questionButtons = document.querySelector(".question-buttons");
const answerMessage = document.getElementById("answerMessage");
const questionCard = document.getElementById("questionCard");

const noQuestions = [
    "ARE YOU REALLY SURE?",
    "THINK ABOUT IT AGAIN!",
    "NOT EVEN A LITTLE?",
    "YOU'RE BREAKING MY HEART!",
    "PLEASE RECONSIDER!",
    "AFTER FOUR YEARS?!",
    "MY HEART SAYS OTHERWISE!",
    "ONE MORE CHANCE?"
];

const noSubtitles = [
    "I think you should reconsider.",
    "Are you absolutely certain?",
    "You know that's not the right answer.",
    "I will keep asking because I love you.",
    "There is still a YES button waiting for you."
];

let noClickCount = 0;

if (noButton && questionText && questionSubtitle && questionCard) {
    noButton.addEventListener("click", () => {
        questionText.textContent =
            noQuestions[noClickCount % noQuestions.length];

        questionSubtitle.textContent =
            noSubtitles[noClickCount % noSubtitles.length];

        noClickCount++;

        // Move the NO button without letting it leave the card.
        const maxX = Math.min(100, questionCard.clientWidth * 0.18);
        const maxY = 28;

        const randomX = (Math.random() * 2 - 1) * maxX;
        const randomY = (Math.random() * 2 - 1) * maxY;

        noButton.style.transform =
            `translate(${randomX}px, ${randomY}px)`;
    });
}

if (yesButton && answerMessage && questionButtons) {
    yesButton.addEventListener("click", () => {
        questionButtons.style.display = "none";
        questionSubtitle.style.display = "none";

        answerMessage.classList.add("show");
    });
}
