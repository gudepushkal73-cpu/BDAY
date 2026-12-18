
// ===================================
// SAMEERA'S BIRTHDAY WEBSITE ❤️
// ===================================

// FLOATING HEARTS
function createHeart() {
    const heart = document.createElement("div");

    const heartTypes = ["💗", "💕", "💖", "💘", "💝", "❤️"];

    heart.innerText =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.position = "fixed";
    heart.style.bottom = "-60px";
    heart.style.left = Math.random() * 95 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";
    heart.style.zIndex = "99999";
    heart.style.pointerEvents = "none";
    heart.style.animation = "sameeraHeartFloat 6s linear forwards";

    document.body.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 6500);
}

// Add the heart animation
const heartStyle = document.createElement("style");

heartStyle.innerHTML = `
@keyframes sameeraHeartFloat {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 1;
    }
    90% {
        opacity: 1;
    }
    100% {
        transform: translateY(-115vh) rotate(360deg);
        opacity: 0;
    }
}`;

document.head.appendChild(heartStyle);

// Start hearts automatically
function startHearts() {
    createHeart();
    setInterval(createHeart, 700);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startHearts);
} else {
    startHearts();
}

// SURPRISE BUTTON
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", function () {
        surpriseMessage.hidden = false;
        surpriseButton.innerText = "I Love You, Sameera! ❤️";
        surpriseButton.disabled = true;
        createConfetti();
    });
}


function createConfetti() {
    const colors = [
        "#ff8fab",
        "#ffc6ff",
        "#cdb4db",
        "#a2d2ff",
        "#fdffb6",
        "#bde0fe"
    ];

    for (let i = 0; i < 150; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(function () {
            piece.remove();
        }, 6000);
    }
}

const celebrateButton = document.getElementById("celebrateButton");
const celebrationMessage = document.getElementById("celebrationMessage");

if (celebrateButton && celebrationMessage) {
    celebrateButton.addEventListener("click", function () {
        celebrationMessage.hidden = false;
        celebrateButton.innerText = "Celebrating You, Sameera! 💗";
        createConfetti();
    });
}

// FINAL SECRET GIFT
const giftButton = document.getElementById("giftButton");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

if (giftButton && giftBox && giftMessage) {
    giftButton.addEventListener("click", function () {
        giftMessage.hidden = false;
        giftBox.innerText = "💝";
        giftButton.innerText = "You Are My Greatest Gift! ❤️";

        giftBox.style.animation = "none";
        giftBox.style.transform = "scale(1.3)";

        createConfetti();

        giftMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}


// INTERACTIVE FINGER CAKE CUTTING
(function () {
    const stage = document.getElementById("cakeStage");
    const wholeCake = document.getElementById("cakeWhole");
    const cakeHalves = document.getElementById("cakeHalves");
    const cutLine = document.getElementById("cutLine");
    const message = document.getElementById("cakeCutMessage");

    if (!stage || !wholeCake || !cakeHalves || !cutLine || !message) {
        return;
    }

    let startX = 0;
    let startY = 0;
    let isSwiping = false;
    let isCut = false;

    stage.addEventListener("pointerdown", function (event) {
        if (isCut) return;

        isSwiping = true;

        const rect = stage.getBoundingClientRect();
        startX = event.clientX - rect.left;
        startY = event.clientY - rect.top;

        cutLine.style.left = startX + "px";
        cutLine.style.top = startY + "px";
        cutLine.style.width = "0px";

        stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener("pointermove", function (event) {
        if (!isSwiping || isCut) return;

        const rect = stage.getBoundingClientRect();
        const currentX = event.clientX - rect.left;
        const currentY = event.clientY - rect.top;

        const distance = Math.hypot(
            currentX - startX,
            currentY - startY
        );

        cutLine.style.width = distance + "px";
        cutLine.style.transform =
            `rotate(${Math.atan2(currentY - startY, currentX - startX) * 180 / Math.PI}deg)`;
        cutLine.style.transformOrigin = "left center";
    });

    function finishCut(event) {
        if (!isSwiping || isCut) return;

        isSwiping = false;

        const rect = stage.getBoundingClientRect();
        const endX = event.clientX - rect.left;
        const endY = event.clientY - rect.top;

        const distance = Math.hypot(
            endX - startX,
            endY - startY
        );

        if (distance < 100) {
            cutLine.style.width = "0px";
            return;
        }

        isCut = true;

        wholeCake.hidden = true;
        cakeHalves.hidden = false;

        cutLine.style.width = distance + "px";

        message.innerText =
            "Yay! You cut your birthday cake! Happy Birthday, Sameera! ❤️🎂";

        if (typeof createConfetti === "function") {
            createConfetti();
        }
    }

    stage.addEventListener("pointerup", finishCut);
    stage.addEventListener("pointercancel", function () {
        isSwiping = false;
        cutLine.style.width = "0px";
    });
})();

const questions = [
  {
    question: "What makes my world more beautiful? ❤️",
    options: [
      "Your beautiful smile 😊",
      "Your loving heart 💗",
      "Simply having you in my life 🥰"
    ],
    reactions: [
      "Your smile is my favourite view. ❤️",
      "Your heart is my favourite place. 💕",
      "Exactly! Life is beautiful because of you. 💖"
    ]
  },
  {
    question: "Where do I wish to be right now? 💞",
    options: [
      "Holding your hand 🤝",
      "Hugging you tightly 🫂",
      "Looking into your eyes 😘"
    ],
    reactions: [
      "I never want to let go of your hand. ❤️",
      "One hug from you is all I need. 💗",
      "I could get lost in your eyes forever. 🥰"
    ]
  },
  {
    question: "What will I always choose? 💍",
    options: [
      "You, every single day ❤️",
      "You, in every lifetime 💫",
      "You, in every universe 🌌"
    ],
    reactions: [
      "Always you, my love. ❤️",
      "In every lifetime, I would find you. 💕",
      "Every universe feels right with you. 💖"
    ]
  },
  {
    question: "What is my favourite place in the world? 🌷",
    options: [
      "Beside you 💗",
      "In your arms 🫂",
      "Anywhere, as long as you're there ❤️"
    ],
    reactions: [
      "Beside you is where I belong. 💕",
      "Your arms feel like home. 🥰",
      "You make every place special. ❤️"
    ]
  },
  {
    question: "What is my biggest birthday wish for you? 🎂",
    options: [
      "May you always be happy 😊",
      "May all your dreams come true ✨",
      "May I always be there to love you ❤️"
    ],
    reactions: [
      "Your happiness means everything to me. 💗",
      "You deserve every beautiful thing in life. 🌸",
      "I promise to keep loving you, always. ❤️"
    ]
  }
];



// DISPLAY THE ROMANTIC LOVE QUIZ
(function () {
    let currentQuestion = 0;

    const questionElement = document.getElementById("quizQuestion");
    const optionsElement = document.getElementById("quizOptions");
    const reactionElement = document.getElementById("quizReaction");
    const nextButton = document.getElementById("nextQuizButton");
    const resultElement = document.getElementById("quizResult");
    const restartButton = document.getElementById("restartQuizButton");

    if (!questionElement || !optionsElement || !reactionElement ||
        !nextButton || !resultElement || !restartButton) {
        return;
    }

    function showQuestion() {
        const q = questions[currentQuestion];

        questionElement.innerText = q.question;
        optionsElement.innerHTML = "";
        reactionElement.innerText = "Choose what your heart feels, My Love. ❤️";
        nextButton.hidden = true;
        resultElement.hidden = true;
        optionsElement.hidden = false;

        q.options.forEach(function (option, index) {
            const button = document.createElement("button");
            button.className = "quiz-option";
            button.innerText = option;

            button.addEventListener("click", function () {
                reactionElement.innerText = q.reactions[index];
                optionsElement.querySelectorAll("button").forEach(function (b) {
                    b.disabled = true;
                });
                nextButton.hidden = false;
            });

            optionsElement.appendChild(button);
        });

        nextButton.innerText =
            currentQuestion === questions.length - 1
                ? "See Your Surprise ❤️"
                : "Next Question 💗";
    }

    nextButton.addEventListener("click", function () {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            questionElement.innerText = "A Little Message For You ❤️";
            optionsElement.hidden = true;
            nextButton.hidden = true;
            resultElement.hidden = false;
            createConfetti();
        }
    });

    restartButton.addEventListener("click", function () {
        currentQuestion = 0;
        showQuestion();
    });

    showQuestion();
})();

/* DO YOU LOVE ME GAME */
(function () {
    const yesButton = document.getElementById("yesLoveButton");
    const noButton = document.getElementById("noLoveButton");
    const area = document.getElementById("loveButtonArea");
    const message = document.getElementById("loveAnswerMessage");

    if (!yesButton || !noButton || !area || !message) return;

    function moveNoButton() {
        const maxX = area.clientWidth - noButton.offsetWidth;
        const maxY = area.clientHeight - noButton.offsetHeight;

        noButton.style.left = Math.random() * maxX + "px";
        noButton.style.top = Math.random() * maxY + "px";
    }

    noButton.addEventListener("pointerenter", moveNoButton);
    noButton.addEventListener("pointerdown", function (event) {
        event.preventDefault();
        moveNoButton();
    });

    yesButton.addEventListener("click", function () {
        message.hidden = false;
        yesButton.innerText = "I LOVE YOU TOO! 💗";
        noButton.hidden = true;
        createConfetti();
    });
})();

// START THE LOVE JOURNEY
const startJourneyButton =
    document.getElementById("startJourneyButton");

if (startJourneyButton) {
    startJourneyButton.addEventListener("click", function () {
        window.location.href = "memories.html";
    });
}
