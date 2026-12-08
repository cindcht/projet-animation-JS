// PARTIE 3


import {
    animationPhoto,
    animationBoutons,
    zoomPhoto
} from "./partie1.js";

import {
    animerCercles,
    animerTableau
} from "./partie2.js";

// CARROUSEL

const photos = [
    "images/naruto.jpg",
    "images/one-piece.jpg",
    "images/spyxfamily.jpg",
    "images/witchhat.jpg",
    "images/tokyorevengers.jpg",
    "images/silentwitch.jpg"
];

const legendes = [
    "Naruto – Un ninja qui rêve de devenir Hokage.",
    "One Piece – L'aventure de Luffy et son équipage.",
    "Spy x Family – L'histoire d'une famille fictive.",
    "Witch Hat Atelier – L'histoire d'une jeune sorcière.",
    "Tokyo Revengers – L'histoire d'une bande de jeunes en difficulté.",
    "Silent Witch – L'histoire d'une jeune sorcière silencieuse."
];

const containerCarousel = document.querySelector("#carousel");


// CREATION DES ELEMENTS

const figure = document.createElement("figure");
const images = document.createElement("img");
const legende = document.createElement("figcaption");

const btnPrecedent = document.createElement("button");
const btnSuivant = document.createElement("button");

const texteChoisissez = document.createElement("span");
const alignButton = document.createElement("div");

const btnTousLesMangas = document.createElement("button");
const tableauMangas = document.createElement("div");


// INITIALISATION

let i = 0;

images.src = photos[i];
legende.textContent = legendes[i];

legende.style.color = "#d69adf";
legende.style.fontSize = "20px";

images.style.width = "200px";
images.style.height = "300px";

figure.style.margin = "0";
figure.style.textAlign = "center";


// AJOUT DES ELEMENTS AU HTML

containerCarousel.appendChild(figure);
containerCarousel.appendChild(alignButton);

figure.appendChild(images);
figure.appendChild(legende);

alignButton.appendChild(btnPrecedent);
alignButton.appendChild(texteChoisissez);
alignButton.appendChild(btnSuivant);


// TEXTE CHOISISSEZ

texteChoisissez.textContent = "choisissez";

texteChoisissez.style.color = "#d69adf";
texteChoisissez.style.fontSize = "18px";
texteChoisissez.style.fontWeight = "bold";


// BOUTONS PRECEDENT ET SUIVANT

btnPrecedent.textContent = "<";
btnSuivant.textContent = ">";

[btnPrecedent, btnSuivant].forEach((btn) => {

    btn.style.color = "#d69adf";
    btn.style.backgroundColor = "transparent";
    btn.style.border = "2px solid #d69adf";
    btn.style.borderRadius = "8px";
    btn.style.padding = "8px 14px";
    btn.style.fontSize = "22px";
    btn.style.fontWeight = "bold";
    btn.style.cursor = "pointer";

});

alignButton.style.display = "flex";
alignButton.style.alignItems = "center";
alignButton.style.justifyContent = "center";
alignButton.style.gap = "15px";


// FONCTION AFFICHER PHOTO

function afficherPhoto() {

    images.src = photos[i];
    legende.textContent = legendes[i];

}


// BOUTON SUIVANT

btnSuivant.addEventListener("click", () => {

    i++;

    if (i >= photos.length) {
        i = 0;
    }

    afficherPhoto();

});


// BOUTON PRECEDENT

btnPrecedent.addEventListener("click", () => {

    i--;

    if (i < 0) {
        i = photos.length - 1;
    }

    afficherPhoto();

});


// FOOTER

const footer = document.querySelector("#footer");

footer.textContent = "Cindy DAUCHART - Projet animation Javascript";

footer.style.color = "#d69adf";
footer.style.textAlign = "center";
footer.style.fontSize = "20px";


// AFFICHER TOUS LES MANGAS

btnTousLesMangas.textContent = "Afficher tous les mangas";

Object.assign(btnTousLesMangas.style, {

    color: "#d69adf",
    backgroundColor: "transparent",
    border: "2px solid #d69adf",
    borderRadius: "8px",
    padding: "10px 20px",
    fontSize: "18px",
    cursor: "pointer",
    margin: "20px"

});

Object.assign(tableauMangas.style, {

    display: "none",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    justifyContent: "center",
    margin: "30px"

});

containerCarousel.appendChild(btnTousLesMangas);

document.body.appendChild(tableauMangas);


// BOUTON AFFICHER / FERMER

btnTousLesMangas.addEventListener("click", () => {

    if (tableauMangas.style.display !== "grid") {

        tableauMangas.style.display = "grid";

        btnTousLesMangas.textContent =
            "Fermer tous les mangas";

        tableauMangas.innerHTML = "";

        photos.forEach((photo, i) => {

            const carte = document.createElement("figure");
            const img = document.createElement("img");
            const texte = document.createElement("figcaption");

            img.src = photo;

            img.style.width = "200px";
            img.style.height = "300px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "10px";

            texte.textContent = legendes[i];

            texte.style.color = "#d69adf";
            texte.style.textAlign = "center";

            carte.appendChild(img);
            carte.appendChild(texte);

            tableauMangas.appendChild(carte);

        });


        // ANIMATION LERP DU TABLEAU

        animerTableau(tableauMangas);


    } else {

        tableauMangas.style.display = "none";

        tableauMangas.style.transform = "translateX(0px)";

        btnTousLesMangas.textContent =
            "Afficher tous les mangas";

    }

});


// APPEL DES FONCTIONS DE LA PARTIE 1

animationPhoto(images);

animationBoutons(btnPrecedent, btnSuivant);

zoomPhoto(images, photos, () => i);


// APPEL DE LA PARTIE 2

animerCercles();
