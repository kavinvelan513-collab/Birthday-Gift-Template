
/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const unwrapBtn = document.getElementById("unwrapBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

const firstScreen = document.getElementById("firstScreen");
const animationScreen = document.getElementById("animationScreen");
const animationNextBtn = document.getElementById("animationNextBtn");

const interactiveScreen = document.getElementById("interactiveScreen");

const memoriesScreen = document.getElementById("memoriesScreen");
const memoriesNextBtn = document.getElementById("memoriesNextBtn");

const surpriseScreen = document.getElementById("surpriseScreen");
const blowBtn = document.getElementById("blowBtn");

const fireworksScreen = document.getElementById("fireworksScreen");
const fireworksCanvas = document.getElementById("fireworksCanvas");
const letterMemoryVideo = document.getElementById("letterMemoryVideo");
const letterContinueBtn = document.getElementById("letterContinueBtn");

const birthdayScreen = document.getElementById("birthdayScreen");
const openLetterBtn = document.getElementById("openLetterBtn");

const letterScreen = document.getElementById("letterScreen");
const closeGiftBtn = document.getElementById("closeGiftBtn");

const typingText = document.getElementById("typingText");
const typingText2 = document.getElementById("typingText2");

/* =====================================
   2. SCREEN DISPLAY HELPER
===================================== */

function showScreen(screen) {

    const screens = [
    firstScreen,
    animationScreen,
    interactiveScreen,
    memoriesScreen,
    surpriseScreen,
    birthdayScreen,
    fireworksScreen,
    letterScreen
];

    screens.forEach(function (item) {

        if (item) {
            item.classList.add("hidden");
            item.classList.remove("show");
            item.style.display = "none";
        }

    });

    if (screen) {

        screen.classList.remove("hidden");
        screen.style.display = "";
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        screen.scrollTop = 0;

        setTimeout(function () {
            screen.classList.add("show");
        }, 50);

    }

}


/* =====================================
   3. UNWRAP → A LITTLE SURPRISE
===================================== */

unwrapBtn.addEventListener("click", function () {

    birthdayMusic.volume = 0.7;

    birthdayMusic.play().catch(function (error) {
        console.log("Music playback needs user interaction:", error);
    });

    showScreen(animationScreen);

});


/* =====================================
   4. A LITTLE SURPRISE → CUPID
===================================== */

animationNextBtn.addEventListener("click", function () {

    showScreen(interactiveScreen);

});


/* =====================================
   5. CUPID ANIMATION → MEMORIES
===================================== */

window.addEventListener("message", function (event) {

    if (event.data === "interactiveGiftNext") {

        showScreen(memoriesScreen);

    }

});


/* =====================================
   6. MEMORIES → MAKE A WISH
===================================== */

memoriesNextBtn.addEventListener("click", function () {

    showScreen(surpriseScreen);

});



/* =====================================
   7. MAKE A WISH — PREMIUM INTERACTION
===================================== */

blowBtn.addEventListener("click", function () {

    const flame = document.querySelector(".flame");

    blowBtn.innerText = "Your wish is on its way... ❤️";
    blowBtn.disabled = true;

    if (flame) {
        flame.classList.add("flame-blow");
    }

    setTimeout(function () {

        if (flame) {
            flame.style.display = "none";
        }

        createWishConfetti();

    }, 700);

    setTimeout(function () {

        showScreen(birthdayScreen);

    }, 5000);

});

/* =====================================
   BIRTHDAY → FIREWORKS → FINAL LETTER
===================================== */

openLetterBtn.addEventListener("click", function () {

    showScreen(fireworksScreen);
    startFireworks();

});

letterContinueBtn.addEventListener("click", function () {
    stopFireworks();
    letterMemoryVideo.pause();

    showScreen(letterScreen);

    const envelope = document.getElementById("letterEnvelope");
    const paper = document.getElementById("letterPaper");

    paper.classList.remove("show");
    envelope.classList.remove("open", "paper-out");

    setTimeout(function () {
        envelope.classList.add("open");

        setTimeout(function () {
            envelope.classList.add("paper-out");
            paper.classList.add("show");

            startTyping();
        }, 1000);

    }, 500);
});


/* =====================================
   9. ORIGINAL LETTER MESSAGES
===================================== */

const message1 =
    "EG MESSAGE1 : Video provides a powerful way to help you prove your point. When you click Online Video, you can paste in the embed code for the video you want to add. You can also type a keyword to search online for the video that best fits your document."
const message2 =
    "EG MESSAGE2 : Video provides a powerful way to help you prove your point. When you click Online Video, you can paste in the embed code for the video you want to add. You can also type a keyword to search online for the video that best fits your document."
/* =====================================
   10. TYPING ANIMATION
===================================== */


function typeMessage(element, message, callback) {

    let index = 0;

    element.textContent = "";
    element.classList.add("typing");


function movePen() {

    if (!writingPen || !element.textContent) return;

    const textNode = element.firstChild;
    if (!textNode) return;

    const range = document.createRange();
    const lastChar = textNode.length - 1;

    range.setStart(textNode, lastChar);
    range.setEnd(textNode, textNode.length);

    const charRect = range.getBoundingClientRect();
    const paper = document.getElementById("letterPaper");
    const paperRect = paper.getBoundingClientRect();

    writingPen.style.left =
        (charRect.right - paperRect.left - 5) + "px";

    writingPen.style.top =
        (charRect.top - paperRect.top - 25) + "px";
}


    function typeCharacter() {

        if (index < message.length) {

            element.textContent += message.charAt(index);
            index++;

            movePen();

            setTimeout(typeCharacter, 45);

        } else {

            element.classList.remove("typing");

            if (callback) {
                callback();
            }

        }

    }

    typeCharacter();

}

/* =====================================
   10.1 START LETTER TYPING
===================================== */

function startTyping() {

    const writingPen = document.getElementById("writingPen");

    if (writingPen) {
        writingPen.classList.remove("finished");
        writingPen.classList.add("active");
    }

    typingText.textContent = "";
    typingText2.textContent = "";

    typingText.style.opacity = "0";
    typingText2.style.opacity = "0";

    setTimeout(function () {

        typingText.style.opacity = "1";

        typeMessage(
            typingText,
            message1,
            function () {

                setTimeout(function () {

                    typingText2.style.opacity = "1";

                    typeMessage(
                        typingText2,
                        message2,
                        function () {

                            setTimeout(function () {

                                if (writingPen) {
                                    writingPen.classList.add("finished");
                                }

                            }, 500);

                        }
                    );

                }, 800);

            }
        );

    }, 500);
}

/* =====================================
   11. WISH CONFETTI
===================================== */

function createWishConfetti() {

    const container = document.getElementById("wishConfetti");

    container.innerHTML = "";

    const colors = [
        "#ff4d6d",
        "#ffd166",
        "#06d6a0",
        "#4cc9f0",
        "#c77dff",
        "#ffffff"
    ];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("wish-piece");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 5 + "s";

        piece.style.width =
            (6 + Math.random() * 7) + "px";

        piece.style.height =
            (10 + Math.random() * 12) + "px";

        container.appendChild(piece);

    }

}


/* =====================================
   12. CLOSE GIFT
===================================== */

closeGiftBtn.addEventListener("click", function () {

    const letterContent = document.querySelector(".letter-content");
    letterContent.classList.add("thank-you-screen");
    letterContent.innerHTML = `
        <div class="envelope">💖</div>

        <h2>Thank You...! 💖</h2>

        <p class="letter-text">
            Hope this little surprise made your day special...
        </p>

        <p class="letter-ending">
            Keep smiling always! ✨
        </p>
    `;

    birthdayMusic.pause();

});

/* =====================================
   PHOTO SLIDESHOW
===================================== */

const photos = [
    {
        image: "media/photos/photo.jpg",
        message: "YOUR SMALL MESSAGE"
    },
    {
        image: "media/photos/photo1.jpg",
        message: "YOUR SMALL MESSAGE"
    },
    {
        image: "media/photos/photo2.jpg",
        message: "YOUR SMALL MESSAGE"
    }
   ,{
        image: "media/photos/photo3.jpg",
        message: "YOUR SMALL MESSAGE"
    },
    {
        image: "media/photos/photo4.jpg",
        message: "YOUR SMALL MESSAGE"
    },
    {
        image: "media/photos/photo5.jpg",
        message: "YOUR SMALL MESSAGE"
    }
   ,{
        image: "media/photos/photo6.jpg",
        message: "YOUR SMALL MESSAGE"
    }
];
let currentPhoto = 0;

const slideshowImage = document.getElementById("slideshowImage");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");
const photoCounter = document.getElementById("photoCounter");
const photoMessage = document.getElementById("photoMessage");

function showPhoto(index) {

    currentPhoto = (index + photos.length) % photos.length;

    const current = photos[currentPhoto];

    slideshowImage.style.opacity = "0";
    photoMessage.style.opacity = "0";

    photoCounter.textContent =
        (currentPhoto + 1) + " / " + photos.length;

    slideshowImage.onload = function () {
        slideshowImage.style.opacity = "1";
        photoMessage.textContent = current.message;
        photoMessage.classList.remove("message-show");

        void photoMessage.offsetWidth;

        photoMessage.classList.add("message-show");
        photoMessage.style.opacity = "1";
    };

    slideshowImage.onerror = function () {
        console.error("Image failed to load:", current.image);
        slideshowImage.style.opacity = "1";
        photoMessage.textContent = current.message;
        photoMessage.style.opacity = "1";
    };

    slideshowImage.src = current.image;

    if (slideshowImage.complete && slideshowImage.naturalWidth > 0) {
        slideshowImage.onload();
    }
}

nextPhoto.addEventListener("click", function () {
    showPhoto(currentPhoto + 1);
});

prevPhoto.addEventListener("click", function () {
    showPhoto(currentPhoto - 1);
});

showPhoto(0);

/* =====================================
   FLOATING WISH SPARKLES
===================================== */

const wishScreen = document.getElementById("surpriseScreen");

function createWishSparkles() {

    if (!wishScreen || wishScreen.dataset.sparklesCreated) return;

    wishScreen.dataset.sparklesCreated = "true";

    for (let i = 0; i < 25; i++) {

        const sparkle = document.createElement("span");

        sparkle.className = "wish-sparkle";
        sparkle.textContent = "✦";

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";
        sparkle.style.animationDelay = Math.random() * 5 + "s";
        sparkle.style.animationDuration = (3 + Math.random() * 4) + "s";

        wishScreen.appendChild(sparkle);
    }
}

createWishSparkles();


/* =====================================
   REALISTIC PURPLE FIREWORKS ANIMATION
===================================== */

let fireworksRunning = false;
let fireworksFrame;
let particles = [];
let rockets = [];
let lastLaunch = 0;

const fireCtx = fireworksCanvas.getContext("2d");

function resizeFireworks() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    fireworksCanvas.width = window.innerWidth * dpr;
    fireworksCanvas.height = window.innerHeight * dpr;

    fireCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeFireworks);

function launchFirework() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = width * (0.15 + Math.random() * 0.7);
    const targetY = height * (0.15 + Math.random() * 0.38);

    rockets.push({
        x: x,
        y: height + 5,
        previousY: height + 5,
        targetY: targetY,
        speed: 5 + Math.random() * 2,
        hue: [285, 310, 330, 45, 265, 190, 220, 350, 55][
        Math.floor(Math.random() * 9)
        ]
    });
}


function createFirework(x, y, hue) {
    const count = 95 + Math.floor(Math.random() * 45);

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 5.5;

        particles.push({
            x: x,
            y: y,
            previousX: x,
            previousY: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,
            decay: 0.008 + Math.random() * 0.008,
            size: 1.2 + Math.random() * 2.5,

            hue: hue + (Math.random() * 50 - 25)
        });
    }
}

function animateFireworks(timestamp) {
    if (!fireworksRunning) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    fireCtx.clearRect(0, 0, width, height);

    // Launch new fireworks continuously
    if (timestamp - lastLaunch > 650) {
        launchFirework();
        lastLaunch = timestamp;
    }

    // Draw rising rockets
    rockets.forEach(function (rocket) {
        rocket.previousY = rocket.y;
        rocket.y -= rocket.speed;

        fireCtx.beginPath();
        fireCtx.moveTo(rocket.x, rocket.previousY);
        fireCtx.lineTo(rocket.x, rocket.y);

        fireCtx.strokeStyle =
            `hsla(${rocket.hue}, 100%, 75%, 0.95)`;

        fireCtx.lineWidth = 4;
        fireCtx.stroke();

        if (rocket.y <= rocket.targetY) {
            createFirework(
                rocket.x,
                rocket.y,
                rocket.hue
            );

            rocket.exploded = true;
        }
    });

    rockets = rockets.filter(r => !r.exploded);

    // Draw spreading sparks
    particles.forEach(function (p) {
        p.previousX = p.x;
        p.previousY = p.y;

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vy += 0.035;

        p.alpha -= p.decay;

        fireCtx.beginPath();
        fireCtx.moveTo(p.previousX, p.previousY);
        fireCtx.lineTo(p.x, p.y);

        fireCtx.strokeStyle =
            `hsla(${p.hue}, 100%, 75%, ${Math.max(0, p.alpha)})`;

        fireCtx.lineWidth = p.size;
        fireCtx.stroke();

        fireCtx.beginPath();
        fireCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        fireCtx.fillStyle =
            `hsla(${p.hue}, 100%, 85%, ${Math.max(0, p.alpha)})`;

        fireCtx.fill();
    });

    particles = particles.filter(p => p.alpha > 0);

    fireworksFrame = requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    if (fireworksRunning) return;

    resizeFireworks();

    fireworksRunning = true;
    lastLaunch = 0;
    particles = [];
    rockets = [];

    fireworksFrame = requestAnimationFrame(animateFireworks);
}

function stopFireworks() {
    fireworksRunning = false;

    cancelAnimationFrame(fireworksFrame);

    particles = [];
    rockets = [];

    fireCtx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );
}
