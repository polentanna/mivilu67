
document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS

    const cover = document.getElementById("cover");
    const inside = document.getElementById("inside");

    const openBookButton = document.getElementById("openBook");
    const closeBookButton = document.getElementById("closeBook");

    const previousButton = document.getElementById("previousPage");
    const nextButton = document.getElementById("nextPage");

    const pageIndicator = document.getElementById("pageIndicator");

    const chapters = Array.from(
        document.querySelectorAll(".chapter")
    );

    let currentChapter = 0;



    // MÚSICA DE LA PORTADA
    const musicButton = document.getElementById("musicButton");
    const musicButtonText = document.getElementById("musicButtonText");
    const bookMusic = document.getElementById("bookMusic");

    musicButton.addEventListener("click", async () => {
        if (bookMusic.paused) {
            try {
                await bookMusic.play();
                musicButton.classList.add("is-playing");
                musicButton.setAttribute("aria-pressed", "true");
                musicButton.setAttribute("aria-label", "Pausar nuestra canción");
                musicButtonText.textContent = "Pausar nuestra canción";
            } catch (error) {
                musicButtonText.textContent = "No se pudo reproducir";
                musicButton.setAttribute("aria-label", "No se pudo reproducir la canción");
            }
        } else {
            bookMusic.pause();
            musicButton.classList.remove("is-playing");
            musicButton.setAttribute("aria-pressed", "false");
            musicButton.setAttribute("aria-label", "Reproducir nuestra canción");
            musicButtonText.textContent = "Reproducir nuestra canción";
        }
    });

    bookMusic.addEventListener("ended", () => {
        musicButton.classList.remove("is-playing");
        musicButton.setAttribute("aria-pressed", "false");
        musicButton.setAttribute("aria-label", "Reproducir nuestra canción");
        musicButtonText.textContent = "Reproducir nuestra canción";
    });

    // MOSTRAR CAPÍTULO

    function showChapter() {

        chapters.forEach((chapter, index) => {
            chapter.classList.toggle(
                "active",
                index === currentChapter
            );
        });

        pageIndicator.textContent =
            `${currentChapter + 1} / ${chapters.length}`;

        previousButton.disabled = currentChapter === 0;

        nextButton.textContent =
            currentChapter === chapters.length - 1
                ? "Volver a la portada ♡"
                : "Siguiente →";

    }


    // ABRIR LIBRO

    openBookButton.addEventListener("click", () => {

        cover.classList.add("hidden");
        inside.classList.add("active");

        currentChapter = 0;

        showChapter();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // CERRAR LIBRO

    closeBookButton.addEventListener("click", () => {

        inside.classList.remove("active");
        cover.classList.remove("hidden");

        currentChapter = 0;

        showChapter();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // SIGUIENTE CAPÍTULO

    nextButton.addEventListener("click", () => {

        if (currentChapter < chapters.length - 1) {

            currentChapter++;

            showChapter();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        } else {

            // AL LLEGAR A LA ÚLTIMA PÁGINA,
            // VOLVER A LA PORTADA

            inside.classList.remove("active");
            cover.classList.remove("hidden");

            currentChapter = 0;

            showChapter();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    });


    // CAPÍTULO ANTERIOR

    previousButton.addEventListener("click", () => {

        if (currentChapter > 0) {

            currentChapter--;

            showChapter();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

    });


    // CORAZONES FLOTANTES

    const backgroundHearts = document.getElementById(
        "backgroundHearts"
    );

    const heartSymbols = [
        "♡",
        "♥",
        "✧",
        "❤",
        "ღ"
    ];


    function createFloatingHeart() {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.textContent =
            heartSymbols[
                Math.floor(Math.random() * heartSymbols.length)
            ];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (14 + Math.random() * 22) + "px";

        const duration = 9 + Math.random() * 9;

        heart.style.animationDuration = duration + "s";

        heart.style.opacity =
            0.25 + Math.random() * 0.35;

        backgroundHearts.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }


    // CORAZONES INICIALES

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {
            createFloatingHeart();
        }, i * 130);

    }


    // CORAZONES CONTINUOS

    setInterval(createFloatingHeart, 350);


    // INICIAR EN LA PORTADA

    showChapter();

});
