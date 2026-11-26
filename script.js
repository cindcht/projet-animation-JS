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
footer.textContent = 'Cindy DAUCHART - Projet animation Javascript';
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



// ANIMATION CERCLE VIOLET AVEC REQUESTANIMATIONFRAME

// Création du cercle
const cercle = document.createElement("div");
document.body.appendChild(cercle);

// Style du cercle
Object.assign(cercle.style, {
    position: "fixed",
    width: "45px",
    height: "45px",
    backgroundColor: "rgb(172, 116, 180)",
    borderRadius: "50%",
    opacity: "0.3",
    pointerEvents: "none",
    zIndex: "5",
    boxShadow: "0 0 20px #d69adf"
});

// Position de départ aléatoire
let x = Math.random() * (window.innerWidth - 45);
let y = Math.random() * (window.innerHeight - 45);

// Destination aléatoire
let cibleX = Math.random() * (window.innerWidth - 45);
let cibleY = Math.random() * (window.innerHeight - 45);

// Déplacement du cercle
function animerCercle() {

    // Calcul de la distance vers la destination
    const distanceX = cibleX - x;
    const distanceY = cibleY - y;

    // Déplacement progressif et fluide
    x += distanceX * 0.010;
    y += distanceY * 0.010;

    // Application de la position
    cercle.style.left = x + "px";
    cercle.style.top = y + "px";

    // Si le cercle arrive près de sa destination
    if (Math.abs(distanceX) < 1 && Math.abs(distanceY) < 1) {

        // Nouvelle destination aléatoire
        cibleX = Math.random() * (window.innerWidth - 45);
        cibleY = Math.random() * (window.innerHeight - 45);
    }

    // Relancer l'animation
    requestAnimationFrame(animerCercle);
}

// Lancement de l'animation
animerCercle();



const cercle2 = document.createElement("div");
document.body.appendChild(cercle2);

// Style du cercle

Object.assign(cercle2.style, {
    position: "fixed",
    width: "45px",
    height: "45px",
    backgroundColor: "rgb(172, 116, 180)",
    borderRadius: "50%",
    opacity: "0.3",
    pointerEvents: "none",
    zIndex: "5",
    boxShadow: "0 0 20px #d69adf"
});

// Position de départ aléatoire
let x2 = Math.random() * (window.innerWidth - 45);
let y2 = Math.random() * (window.innerHeight - 45);

// Destination aléatoire
let cible2X = Math.random() * (window.innerWidth - 45);
let cible2Y = Math.random() * (window.innerHeight - 45);

// Déplacement du cercle
function animerCercle2() {

    // Calcul de la distance vers la destination
    const distance2X = cible2X - x2;
    const distance2Y = cible2Y - y2;

    // Déplacement progressif et fluide
    x2 += distance2X * 0.010;
    y2 += distance2Y * 0.010;

    // Application de la position
    cercle2.style.left = x2 + "px";
    cercle2.style.top = y2 + "px";

    // Si le cercle arrive près de sa destination
    if (Math.abs(distance2X) < 1 && Math.abs(distance2Y) < 1) {

        // Nouvelle destination aléatoire
        cible2X = Math.random() * (window.innerWidth - 45);
        cible2Y = Math.random() * (window.innerHeight - 45);
    }

    // Relancer l'animation
    requestAnimationFrame(animerCercle2);
}

// Lancement de l'animation
animerCercle2();



const cercle3 = document.createElement("div");
document.body.appendChild(cercle3);

// Style du cercle

Object.assign(cercle3.style, {
    position: "fixed",
    width: "45px",
    height: "45px",
    backgroundColor: "rgb(172, 116, 180)",
    borderRadius: "50%",
    opacity: "0.3",
    pointerEvents: "none",
    zIndex: "5",
    boxShadow: "0 0 20px #d69adf"
});

// Position de départ aléatoire
let x3 = Math.random() * (window.innerWidth - 45);
let y3 = Math.random() * (window.innerHeight - 45);

// Destination aléatoire
let cible3X = Math.random() * (window.innerWidth - 45);
let cible3Y = Math.random() * (window.innerHeight - 45);

// Déplacement du cercle
function animerCercle3() {

    // Calcul de la distance vers la destination
    const distance3X = cible3X - x3;
    const distance3Y = cible3Y - y3;

    // Déplacement progressif et fluide
    x3 += distance3X * 0.010;
    y3 += distance3Y * 0.010;

    // Application de la position
    cercle3.style.left = x3 + "px";
    cercle3.style.top = y3 + "px";

    // Si le cercle arrive près de sa destination
    if (Math.abs(distance3X) < 1 && Math.abs(distance3Y) < 1) {

        // Nouvelle destination aléatoire
        cible3X = Math.random() * (window.innerWidth - 45);
        cible3Y = Math.random() * (window.innerHeight - 45);
    }

    // Relancer l'animation
    requestAnimationFrame(animerCercle3);
}

// Lancement de l'animation
animerCercle3();


const cercle4 = document.createElement("div");
document.body.appendChild(cercle4);

// Style du cercle

Object.assign(cercle4.style, {
    position: "fixed",
    width: "45px",
    height: "45px",
    backgroundColor: "rgb(172, 116, 180)",
    borderRadius: "50%",
    opacity: "0.3",
    pointerEvents: "none",
    zIndex: "5",
    boxShadow: "0 0 20px #d69adf"
});

// Position de départ aléatoire
let x4 = Math.random() * (window.innerWidth - 45);
let y4 = Math.random() * (window.innerHeight - 45);

// Destination aléatoire
let cible4X = Math.random() * (window.innerWidth - 45);
let cible4Y = Math.random() * (window.innerHeight - 45);

// Déplacement du cercle
function animerCercle4() {

    // Calcul de la distance vers la destination
    const distance4X = cible4X - x4;
    const distance4Y = cible4Y - y4;

    // Déplacement progressif et fluide
    x4 += distance4X * 0.010;
    y4 += distance4Y * 0.010;

    // Application de la position
    cercle4.style.left = x4 + "px";
    cercle4.style.top = y4 + "px";

    // Si le cercle arrive près de sa destination
    if (Math.abs(distance4X) < 1 && Math.abs(distance4Y) < 1) {

        // Nouvelle destination aléatoire
        cible4X = Math.random() * (window.innerWidth - 45);
        cible4Y = Math.random() * (window.innerHeight - 45);
    }

    // Relancer l'animation
    requestAnimationFrame(animerCercle4);
}

// Lancement de l'animation
animerCercle4();