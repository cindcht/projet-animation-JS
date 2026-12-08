// PARTIE 2
import { animate, inView, scroll } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

export function creerCercle() {

    const cercle = document.createElement("div");

    document.body.appendChild(cercle);

    Object.assign(cercle.style, {
        position: "fixed",
        width: "45px",
        height: "45px",
        backgroundColor: "rgb(172,116,180)",
        borderRadius: "50%",
        opacity: "0.2",
        pointerEvents: "none",
        zIndex: "5",
        boxShadow: "0 0 20px #d69adf"
    });

    cercle.style.left = Math.random() * (window.innerWidth - 45) + "px";
    cercle.style.top = Math.random() * (window.innerHeight - 45) + "px";

    function nouvelEmplacement() {

        const cibleX = Math.random() * (window.innerWidth - 45);
        const cibleY = Math.random() * (window.innerHeight - 45);

        animate(cercle, {
            left: cibleX,
            top: cibleY
        }, {
            type: "spring",
            stiffness: 100,
            damping: 50
        }).finished.then(nouvelEmplacement).catch(() => { });
    }

    nouvelEmplacement();
}

export function animerCercles() {

    for (let i = 0; i < 6; i++) {
        creerCercle();
    }
}

export function lerp(depart, arrivee, facteur) {
    return depart + (arrivee - depart) * facteur;
}

export function animerTableau(tableauMangas) {

    let posX = -window.innerWidth;
    const cibleX = 0;

    function animer() {

        posX = lerp(posX, cibleX, 0.02);

        tableauMangas.style.transform = `translateX(${posX}px)`;

        if (Math.abs(cibleX - posX) > 0.1) {
            requestAnimationFrame(animer);
        } else {
            tableauMangas.style.transform = "translateX(0px)";
        }
    }

    animer();
}

// Animation du bouton "Afficher tout" inView

const images = document.querySelectorAll("img");

images.forEach((pic) => {

    // image au début
    pic.style.transform = "scale(0.1) rotate(-35deg)";
    pic.style.filter = "blur(50px)";

    inView(pic, () => {

        animate(pic, {
            opacity: [0, 1],
            scale: [0.1, 1.2, 1],
            filter: ["blur(50px)", "blur(0px)"],

        }, {
            duration: 1.5,
            ease: "ease-out"
        });

    }, {
        amount: 0
    });

});

//animtion scroll barre

const barreScroll = document.createElement("div");

Object.assign(barreScroll.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "6px",
    background: "#d097f3",
    boxShadow: "0 0 15px #ca35eb",
    zIndex: "999999",
    transformOrigin: "left",
    pointerEvents: "none"
});

document.body.appendChild(barreScroll);

scroll(
    animate(barreScroll, {
        scaleX: [0, 1]
    }),
    {
        offset: ["start start", "end end"]
    }
);



