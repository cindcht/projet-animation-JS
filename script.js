
// import { animate } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

// // CARROUSEL

// const photos = [
//     "images/naruto.jpg",
//     "images/one-piece.jpg",
//     "images/spyxfamily.jpg",
//     "images/witchhat.jpg",
//     "images/tokyorevengers.jpg",
//     "images/silentwitch.jpg"
// ];

// const legendes = [
//     "Naruto – Un ninja qui rêve de devenir Hokage.",
//     "One Piece – L'aventure de Luffy et son équipage.",
//     "Spy x Family – L'histoire d'une famille fictive.",
//     "Witch Hat Atelier – L'histoire d'une jeune sorcière.",
//     "Tokyo Revengers – L'histoire d'une bande de jeunes en difficulté.",
//     "Silent Witch – L'histoire d'une jeune sorcière silencieuse."
// ];

// const containerCarousel = document.querySelector("#carousel");

// const figure = document.createElement("figure");
// const btnPrecedent = document.createElement("button");
// const images = document.createElement("img");
// const legende = document.createElement("figcaption");
// const btnSuivant = document.createElement("button");
// const texteChoisissez = document.createElement("span");
// const alignButton = document.createElement("div");


// alignButton.style.display = "flex";
// alignButton.style.alignItems = "center";
// alignButton.style.justifyContent = "center";
// alignButton.style.gap = "15px";

// let i = 0;

// images.src = photos[i];
// legende.textContent = legendes[i];
// legende.style.color = "#d69adf";
// legende.style.fontSize = "20px";
// images.style.width = "200px";
// images.style.height = "300px";

// containerCarousel.appendChild(figure);
// containerCarousel.appendChild(alignButton);

// figure.appendChild(images);
// figure.appendChild(legende);

// figure.style.margin = "0";
// figure.style.textAlign = "center";

// alignButton.appendChild(btnPrecedent);
// alignButton.appendChild(texteChoisissez);
// alignButton.appendChild(btnSuivant);

// texteChoisissez.textContent = "choisissez";
// texteChoisissez.style.color = "#d69adf";
// texteChoisissez.style.fontSize = "18px";
// texteChoisissez.style.fontWeight = "bold";

// btnPrecedent.textContent = "<";
// btnSuivant.textContent = ">";

// [btnPrecedent, btnSuivant].forEach((btn) => {
//     btn.style.color = "#d69adf";
//     btn.style.backgroundColor = "transparent";
//     btn.style.border = "2px solid #d69adf";
//     btn.style.borderRadius = "8px";
//     btn.style.padding = "8px 14px";
//     btn.style.fontSize = "22px";
//     btn.style.fontWeight = "bold";
//     btn.style.cursor = "pointer";
// });

// function afficherPhoto() {
//     images.src = photos[i];
//     legende.textContent = legendes[i];
// }

// btnSuivant.addEventListener("click", () => {
//     i++;

//     if (i >= photos.length) {
//         i = 0;
//     }

//     afficherPhoto();
// });

// btnPrecedent.addEventListener("click", () => {
//     i--;

//     if (i < 0) {
//         i = photos.length - 1;
//     }

//     afficherPhoto();
// });

// // FOOTER

// const footer = document.querySelector("#footer");

// footer.textContent = "Cindy DAUCHART - Projet animation Javascript";
// footer.style.color = "#d69adf";
// footer.style.textAlign = "center";
// footer.style.fontSize = "20px";

// // AGRANDISSEMENT PHOTO

// const bigPhotoBox = document.createElement("div");

// Object.assign(bigPhotoBox.style, {
//     position: "fixed",
//     top: "0",
//     left: "0",
//     width: "100%",
//     height: "100%",
//     background: "rgba(0, 0, 0, 0.9)",
//     display: "none",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: "9999",
//     cursor: "zoom-out"
// });

// document.body.appendChild(bigPhotoBox);

// const grandePhoto = document.createElement("img");

// Object.assign(grandePhoto.style, {
//     maxWidth: "90%",
//     maxHeight: "90%",
//     objectFit: "contain",
//     cursor: "default"
// });

// bigPhotoBox.appendChild(grandePhoto);

// images.addEventListener("click", () => {
//     grandePhoto.src = photos[i];
//     bigPhotoBox.style.display = "flex";
//     document.body.style.overflow = "hidden";
// });

// bigPhotoBox.addEventListener("click", (event) => {
//     if (event.target === bigPhotoBox) {
//         bigPhotoBox.style.display = "none";
//         document.body.style.overflow = "";
//     }
// });

// document.addEventListener("keydown", (event) => {
//     if (event.key === "Escape") {
//         bigPhotoBox.style.display = "none";
//         document.body.style.overflow = "";
//     }
// });

// // ANIMATION PHOTO

// images.style.transition = "transform 0.3s ease";

// images.addEventListener("mouseenter", () => {
//     images.style.transform = "scale(1.1)";
// });

// images.addEventListener("mouseleave", () => {
//     images.style.transform = "scale(1)";
// });

// // ANIMATION BOUTONS

// [btnPrecedent, btnSuivant].forEach((btn) => {
//     btn.style.transition = "transform 0.3s ease";

//     btn.addEventListener("mouseenter", () => {
//         btn.style.transform = "scale(1.2)";
//     });

//     btn.addEventListener("mouseleave", () => {
//         btn.style.transform = "scale(1)";
//     });
// });


// // ANIMATION CERCLES DANS LE BG

// function creerCercle() {
//     const cercle = document.createElement("div");

//     document.body.appendChild(cercle);

//     Object.assign(cercle.style, {
//         position: "fixed",
//         width: "45px",
//         height: "45px",
//         backgroundColor: "rgb(172, 116, 180)",
//         borderRadius: "50%",
//         opacity: "0.2",
//         pointerEvents: "none",
//         zIndex: "5",
//         boxShadow: "0 0 20px #d69adf"
//     });

//     // Position de départ aléatoire
//     let x = Math.random() * (window.innerWidth - 45);
//     let y = Math.random() * (window.innerHeight - 45);

//     cercle.style.left = x + "px";
//     cercle.style.top = y + "px";

//     function nouvelEmplacement() {
//         const cibleX = Math.random() * (window.innerWidth - 45);
//         const cibleY = Math.random() * (window.innerHeight - 45);

//         animate(
//             cercle,
//             {
//                 left: cibleX,
//                 top: cibleY
//             },
//             {
//                 type: "spring",
//                 stiffness: 100,
//                 damping: 50
//             }
//         ).finished.then(() => {
//             nouvelEmplacement();
//         }).catch(() => { });
//     }

//     nouvelEmplacement();
// }

// // Création des 8 cercles
// for (let i = 0; i < 6; i++) {
//     creerCercle();
// }

// // AFFICHER TOUS LES MANGAS

// const btnTousLesMangas = document.createElement("button");
// btnTousLesMangas.textContent = "Afficher tous les mangas";

// const tableauMangas = document.createElement("div");

// Object.assign(btnTousLesMangas.style, {
//     color: "#d69adf",
//     backgroundColor: "transparent",
//     border: "2px solid #d69adf",
//     borderRadius: "8px",
//     padding: "10px 20px",
//     fontSize: "18px",
//     cursor: "pointer",
//     margin: "20px"
// });

// Object.assign(tableauMangas.style, {
//     display: "none",
//     gridTemplateColumns: "repeat(3, 1fr)",
//     gap: "20px",
//     justifyContent: "center",
//     margin: "30px"
// });

// containerCarousel.appendChild(btnTousLesMangas);
// document.body.appendChild(tableauMangas);

// // ANIMATION LERP DU TABLEAU

// let posX = -window.innerWidth;
// const cibleX = 0;

// function lerp(depart, arrivee, facteur) {
//     return depart + (arrivee - depart) * facteur;
// }

// function animerLerp() {
//     posX = lerp(posX, cibleX, 0.1);

//     tableauMangas.style.transform = `translateX(${posX}px)`;

//     if (Math.abs(cibleX - posX) > 0.1) {
//         requestAnimationFrame(animerLerp);
//     } else {
//         posX = cibleX;
//         tableauMangas.style.transform = `translateX(${posX}px)`;
//     }
// }

// // BOUTON AFFICHER / FERMER

// btnTousLesMangas.addEventListener("click", () => {

//     if (tableauMangas.style.display !== "grid") {

//         tableauMangas.style.display = "grid";
//         btnTousLesMangas.textContent = "Fermer tous les mangas";

//         tableauMangas.innerHTML = "";

//         photos.forEach((photo, i) => {

//             const carte = document.createElement("figure");
//             const img = document.createElement("img");
//             const texte = document.createElement("figcaption");

//             img.src = photo;
//             img.style.width = "200px";
//             img.style.height = "300px";
//             img.style.objectFit = "cover";
//             img.style.borderRadius = "10px";

//             texte.textContent = legendes[i];
//             texte.style.color = "#d69adf";
//             texte.style.textAlign = "center";

//             carte.appendChild(img);
//             carte.appendChild(texte);

//             tableauMangas.appendChild(carte);
//         });

//         // Départ à gauche de l'écran
//         posX = -window.innerWidth;
//         tableauMangas.style.transform = `translateX(${posX}px)`;

//         // Lancement de l'animation Lerp
//         animerLerp();

//     } else {

//         tableauMangas.style.display = "none";
//         tableauMangas.style.transform = "translateX(0px)";
//         btnTousLesMangas.textContent = "Afficher tous les mangas";

//     }

// });


