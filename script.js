
// Création du carousel et emplacement HTML

// Tableau des photos
const photos = [
    "images/naruto.jpg",
    "images/one-piece.jpg"
];

// Tableau des légendes
const legendes = [
    "Naruto – Un ninja qui rêve de devenir Hokage.",
    "One Piece – L'aventure de Luffy et son équipage."
];

// Récupération du carousel
const containerCarousel = document.querySelector('#carousel');

// Création des éléments
const figure = document.createElement("figure");
const btnPrecedent = document.createElement("button");
const images = document.createElement("img");
const legende = document.createElement("figcaption");
const btnSuivant = document.createElement("button");
const texteChoisissez = document.createElement("span");

// Création du container des boutons pour les aligner
const alignButton = document.createElement("div");

alignButton.style.display = "flex";
alignButton.style.alignItems = "center";
alignButton.style.justifyContent = "center";
alignButton.style.gap = "15px";

//afficher les éléments dans le HTML
// Affichage de la photo par défaut
let i = 0;
images.src = photos[i];
legende.textContent = legendes[i];
legende.style.color = "#d69adf";
legende.style.fontSize = "20px";
images.style.width = "200px";
images.style.height = "200px";

// Organisation des éléments dans le container carousel
containerCarousel.appendChild(alignButton);
containerCarousel.appendChild(figure);

figure.appendChild(images);
figure.appendChild(legende);

figure.style.margin = "0";
figure.style.textAlign = "center";

alignButton.appendChild(btnPrecedent);
alignButton.appendChild(texteChoisissez);
alignButton.appendChild(btnSuivant);

containerCarousel.appendChild(alignButton);

// Texte entre les boutons
texteChoisissez.textContent = "choisissez";
texteChoisissez.style.color = "#d69adf";
texteChoisissez.style.fontSize = "18px";
texteChoisissez.style.fontWeight = "bold";

// Texte des boutons
btnPrecedent.textContent = "<";
btnSuivant.textContent = ">";

// Couleur et style des boutons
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

// Faire fonctionner le carousel
function afficherPhoto() {
    images.src = photos[i];
    legende.textContent = legendes[i];
}

// Bouton suivant
btnSuivant.addEventListener("click", () => {
    i++;

    if (i >= photos.length) {
        i = 0;
    }

    afficherPhoto();
});

// Bouton précédent
btnPrecedent.addEventListener("click", () => {
    i--;

    if (i < 0) {
        i = photos.length - 1;
    }

    afficherPhoto();
});

const footer = document.querySelector('#footer');
footer.textContent = 'Cindy DAUCHART - Porjet animation Javascript';
footer.style.color = "#d69adf";
footer.style.textAlign = "center";
footer.style.fontSize = "20px";

// ANIMATIONS

// Création de l'emplacement HTML où la photo s'ouvrira
const bigPhotoBox = document.createElement("div");

Object.assign(bigPhotoBox.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.9)",
    display: "none",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "9999",
    cursor: "zoom-out"
});

document.body.appendChild(bigPhotoBox);

// Image agrandie
const grandePhoto = document.createElement("img");

Object.assign(grandePhoto.style, {
    maxWidth: "90%",
    maxHeight: "90%",
    objectFit: "contain",
    cursor: "default"
});

bigPhotoBox.appendChild(grandePhoto);

// Agrandissement de la photo
images.addEventListener("click", () => {
    grandePhoto.src = photos[i];
    bigPhotoBox.style.display = "flex";
    document.body.style.overflow = "hidden";
});

// Fermeture de la photo agrandie
bigPhotoBox.addEventListener("click", (event) => {
    if (event.target === bigPhotoBox) {
        bigPhotoBox.style.display = "none";
        document.body.style.overflow = "";
    }
});

// Fermeture avec Échap
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        bigPhotoBox.style.display = "none";
        document.body.style.overflow = "";
    }
});

// Agrandir les photos au passage de la souris
images.style.transition = "transform 0.3s ease";

images.addEventListener("mouseenter", () => {
    images.style.transform = "scale(1.1)";
});

images.addEventListener("mouseleave", () => {
    images.style.transform = "scale(1)";
});

// Animation des boutons
[btnPrecedent, btnSuivant].forEach((btn) => {
    btn.style.transition = "transform 0.3s ease";

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.2)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});


