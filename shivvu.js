/* =====================================================
   FLOATING HEARTS
===================================================== */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add(
        "floating-heart"
    );

    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💘",
        "💞"
    ];

    heart.innerHTML =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.fontSize =
        (Math.random() * 25 + 15)
        + "px";


    heart.style.animationDuration =
        (Math.random() * 4 + 4)
        + "s";


    document.body.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    }, 8000);

}


/* Create hearts every 700ms */

setInterval(
    createHeart,
    700
);



/* =====================================================
   YES BUTTON
===================================================== */

function sayYes() {

    /* Create many hearts */

    for (
        let i = 0;
        i < 60;
        i++
    ) {

        setTimeout(
            createHeart,
            i * 40
        );

    }


    /* Show celebration */

    setTimeout(() => {

        alert(
            "Yayyy! ❤️ Addi said YES! 🥹💕"
        );

    }, 500);


}



/* =====================================================
   NO BUTTON
===================================================== */

const noButton =
    document.getElementById(
        "noButton"
    );


if (noButton) {

    noButton.addEventListener(
        "mouseover",
        moveNoButton
    );


    noButton.addEventListener(
        "touchstart",
        moveNoButton
    );

}


function moveNoButton() {

    const maxX =
        window.innerWidth - 180;


    const maxY =
        window.innerHeight - 100;


    const randomX =
        Math.random() * maxX;


    const randomY =
        Math.random() * maxY;


    noButton.style.position =
        "fixed";


    noButton.style.left =
        randomX + "px";


    noButton.style.top =
        randomY + "px";

}



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".card, .shayari, .reason, .photo-card, .future-card, .story-box, .letter"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.style.opacity =
                            "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                }
            );

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach(
    (element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "0.8s ease";

        observer.observe(
            element
        );

    }
);
