
/* ==================================================
   SANJAY ❤️ SEMBARUTHI
   PREMIUM 3D ROMANTIC BIRTHDAY WEBSITE
================================================== */


/* ==========================================
   1. OUR SIX YEARS MEMORIES
========================================== */

const memories = [
    {
        image: "photo1.jpeg",
        title: "Our First Memory ❤️"
    },
    {
        image: "photo 2.jpeg",
        title: "Your Beautiful Smile 😊"
    },
    {
        image: "photo 3.jpeg",
        title: "Our Special Moments 💕"
    },
    {
        image: "photo 4.jpeg",
        title: "Unforgettable Days ✨"
    },
    {
        image: "photo 5.jpeg",
        title: "My Favourite Person 🌸"
    },
    {
        image: "photo 6.jpeg",
        title: "Forever Together ❤️"
    }
];


/* ==========================================
   2. SCREEN NAVIGATION
========================================== */

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==========================================
   3. 3D LOVE GAME INTRO
========================================== */

function startLoveJourney() {

    const intro = document.getElementById("loveIntro");
    const startButton = document.getElementById("startLove");

    if (!intro || !startButton || startButton.disabled) return;

    startButton.disabled = true;
    startButton.textContent = "ENTERING OUR LOVE WORLD... ❤️";

    intro.classList.add("hide");

    // Start birthday music after user's click
    const music = document.getElementById("birthdayMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (music) {
        music.play()
            .then(() => {
                if (musicBtn) {
                    musicBtn.textContent = "♫ Pause Music";
                }
            })
            .catch(() => {
                if (musicBtn) {
                    musicBtn.textContent = "♫ Play Music";
                }
            });
    }

    setTimeout(() => {

        intro.remove();

        // Show the first birthday screen
        showScreen("welcome");

    }, 1300);
}


/* ==========================================
   4. MUSIC PLAY / PAUSE
========================================== */

function toggleMusic() {

    const music = document.getElementById("birthdayMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!music) return;

    if (music.paused) {

        music.play()
            .then(() => {
                if (musicBtn) {
                    musicBtn.textContent = "♫ Pause Music";
                }
            })
            .catch(() => {
                if (musicBtn) {
                    musicBtn.textContent = "Music unavailable";
                }
            });

    } else {

        music.pause();

        if (musicBtn) {
            musicBtn.textContent = "♫ Play Music";
        }
    }
}


/* ==========================================
   5. BIRTHDAY CAKE CANDLE
========================================== */

function blowCandles() {

    const flame = document.getElementById("flame");
    const message = document.getElementById("cakeMessage");

    if (flame) {
        flame.classList.add("off");
    }

    if (message) {
        message.textContent =
            "Your wish deserves to come true! ❤️";
    }

    createHearts(25);
}


/* ==========================================
   6. FLOATING HEARTS
========================================== */

function createHearts(count) {

    for (let i = 0; i < count; i++) {

        const heart = document.createElement("div");

        heart.textContent = ["💗", "💕", "❤️", "💖"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-40px";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.zIndex = "9999";
        heart.style.pointerEvents = "none";

        heart.style.transition =
            "transform 4s linear, opacity 4s";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {

            heart.style.transform =
                `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;

            heart.style.opacity = "0";

        });

        setTimeout(() => heart.remove(), 4200);
    }
}


/* ==========================================
   7. BACKGROUND STARS
========================================== */

function createStars() {

    const stars = document.getElementById("stars");

    if (!stars) return;

    stars.innerHTML = "";

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.textContent = "✦";

        star.style.position = "absolute";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (8 + Math.random() * 12) + "px";

        star.style.color = "#ffffff";
        star.style.textShadow = "0 0 12px #ff8bd3";

        star.style.animation =
            "starTwinkle 2s ease-in-out infinite alternate";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        stars.appendChild(star);
    }
}


/* ==========================================
   8. FALLING ROSE PETALS
========================================== */

function createRosePetal() {

    const petal = document.createElement("div");

    petal.className = "rose-petal";

    petal.textContent = ["🌹", "🌸", "💗", "🌺"][
        Math.floor(Math.random() * 4)
    ];

    petal.style.position = "fixed";
    petal.style.top = "-40px";
    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (14 + Math.random() * 18) + "px";

    petal.style.pointerEvents = "none";
    petal.style.zIndex = "100";
    
    const duration = 6 + Math.random() * 5;

    petal.style.animation =
        `roseFall ${duration}s linear forwards`;

    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), duration * 1000);
}


/* ==========================================
   9. BIRTHDAY COUNTDOWN
========================================== */

function updateCountdown() {

    const birthday = new Date(2026, 11, 21, 0, 0, 0);
    const now = new Date();

    const difference = birthday - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        return;
    }

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        return;
    }

    const days = Math.floor(difference / 86400000);

    const hours = Math.floor(
        (difference % 86400000) / 3600000
    );

    const minutes = Math.floor(
        (difference % 3600000) / 60000
    );

    const seconds = Math.floor(
        (difference % 60000) / 1000
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}


/* ==========================================
   10. LOAD PHOTO GALLERY
========================================== */

function loadMemories() {

    const gallery = document.getElementById("photoGallery");

    if (!gallery) return;

    gallery.innerHTML = "";

    memories.forEach((memory, index) => {

        const card = document.createElement("div");

        card.className = "photo-card";

        const img = document.createElement("img");

        img.src = memory.image;
        img.alt = memory.title;
        img.loading = "lazy";
        img.dataset.index = index;

        img.onerror = function () {
            console.warn("Photo not found:", memory.image);
        };

        const caption = document.createElement("p");

        caption.textContent = memory.title;

        card.appendChild(img);
        card.appendChild(caption);

        gallery.appendChild(card);
    });
}


/* ==========================================
   11. FULLSCREEN PHOTO VIEWER
========================================== */

let currentPhoto = 0;

function openPhoto(index) {

    if (index < 0 || index >= memories.length) return;

    currentPhoto = index;

    const lightbox = document.getElementById("lightbox");

    if (!lightbox) return;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

    displayPhoto();
}


function displayPhoto() {

    const photo = memories[currentPhoto];

    if (!photo) return;

    const fullPhoto = document.getElementById("fullPhoto");
    const caption = document.getElementById("photoCaption");

    if (fullPhoto) {

        fullPhoto.src = photo.image;
        fullPhoto.alt = photo.title;
    }

    if (caption) {
        caption.textContent = photo.title;
    }
}


function closePhoto() {

    const lightbox = document.getElementById("lightbox");

    if (!lightbox) return;

    lightbox.classList.remove("show");

    document.body.style.overflow = "";
}


function changePhoto(direction) {

    currentPhoto =
        (currentPhoto + direction + memories.length) % memories.length;

    displayPhoto();
}


/* ==========================================
   12. 3D GLASS CARD MOVEMENT
========================================== */

function activate3DCards() {

    if (window.innerWidth < 768) return;

    const cards = document.querySelectorAll(".glass");

    cards.forEach(card => {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 35;
            const rotateY = (x - centerX) / 35;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener("mouseleave", function () {

            card.style.transform = "";
        });
    });
}


/* ==========================================
   13. 3D PHOTO CARD MOVEMENT
========================================== */

function activate3DPhotos() {

    if (window.innerWidth < 768) return;

    const cards = document.querySelectorAll(".photo-card");

    cards.forEach(card => {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY =
                ((x / rect.width) - 0.5) * 15;

            const rotateX =
                ((y / rect.height) - 0.5) * -15;

            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener("mouseleave", function () {

            card.style.transform = "";
        });
    });
}


/* ==========================================
   14. KEYBOARD PHOTO CONTROLS
========================================== */

function activateKeyboardControls() {

    document.addEventListener("keydown", function (event) {

        const lightbox = document.getElementById("lightbox");

        if (!lightbox || !lightbox.classList.contains("show")) {
            return;
        }

        if (event.key === "Escape") {
            closePhoto();
        }

        if (event.key === "ArrowRight") {
            changePhoto(1);
        }

        if (event.key === "ArrowLeft") {
            changePhoto(-1);
        }
    });
}


/* ==========================================
   15. LOVE INTRO PETALS
========================================== */

function createIntroPetal() {

    const petals = document.getElementById("introPetals");
    const intro = document.getElementById("loveIntro");

    if (!petals || !intro || intro.classList.contains("hide")) {
        return;
    }

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent = ["🌹", "🌸", "💗", "✨"][
        Math.floor(Math.random() * 4)
    ];

    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => petal.remove(), 10000);
}


/* ==========================================
   16. INITIALIZE WEBSITE
========================================== */

function initializeWebsite() {

    // 3D Love Game Start Button
    const startButton = document.getElementById("startLove");

    if (startButton) {
        startButton.addEventListener("click", startLoveJourney);
    }

    // Background stars
    createStars();

    // Birthday countdown
    updateCountdown();

    setInterval(updateCountdown, 1000);

    // Load six memories
    loadMemories();

    // Activate 3D effects
    activate3DCards();
    activate3DPhotos();

    // Falling rose petals
    setInterval(createRosePetal, 1100);

    // Love Intro petals
    setInterval(createIntroPetal, 450);

    // Floating hearts
    setInterval(function () {

        const activeScreen =
            document.querySelector(".screen.active");

        if (activeScreen && Math.random() > 0.5) {
            createHearts(1);
        }

    }, 3000);


    // Gallery click to open fullscreen
    const gallery = document.getElementById("photoGallery");

    if (gallery) {

        gallery.addEventListener("click", function (event) {

            const img = event.target.closest(".photo-card img");

            if (!img) return;

            const index = Number(img.dataset.index);

            openPhoto(index);
        });
    }


    // Close photo by clicking outside
    const lightbox = document.getElementById("lightbox");

    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closePhoto();
            }
        });
    }


    // Keyboard controls
    activateKeyboardControls();

}


// Initialize after HTML loads
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeWebsite);

} else {

    initializeWebsite();

}


/* ==========================================
   END OF SANJAY ❤️ SEMBARUTHI WEBSITE
========================================== */
