//partie 1

import { animate } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

export function animationPhoto(images) {

    images.style.width = "180px";
    images.style.height = "180px";
    images.style.objectFit = "cover";
    images.style.borderRadius = "50%";
    images.style.transition = "transform 0.2s ease";
    images.style.position = "relative";
    images.style.zIndex = "1000";
    images.style.transformStyle = "preserve-3d";
    images.style.boxShadow = "0 10px 25px rgba(0,0,0,0.35)";

    // Perspective 3D
    images.style.transformOrigin = "center";

    const cercle = document.createElement("div");

    Object.assign(cercle.style, {
        position: "fixed",
        width: "190px",
        height: "190px",
        border: "3px solid transparent",
        borderTop: "3px solid #d69adf",
        borderRight: "3px solid #ca35eb",
        borderRadius: "50%",
        boxShadow: "0 0 15px #ca35eb, 0 0 30px #d69adf",
        pointerEvents: "none",
        zIndex: "999",
        boxSizing: "border-box"
    });

    document.body.appendChild(cercle);

    function positionnerCercle() {
        const rect = images.getBoundingClientRect();

        cercle.style.left = rect.left + (rect.width - 190) / 2 + "px";
        cercle.style.top = rect.top + (rect.height - 190) / 2 + "px";
    }

    positionnerCercle();

    // Rotation continue du cercle
    animate(cercle, {
        rotate: 360
    }, {
        duration: 3,
        repeat: Infinity,
        ease: "linear"
    });

    window.addEventListener("scroll", positionnerCercle);

    // Effet Tilt 3D au déplacement de la souris
    images.addEventListener("mousemove", (event) => {

        const rect = images.getBoundingClientRect();

        const centreX = rect.left + rect.width / 2;
        const centreY = rect.top + rect.height / 2;

        const sourisX = event.clientX - centreX;
        const sourisY = event.clientY - centreY;

        const rotationY = (sourisX / (rect.width / 2)) * 25;
        const rotationX = -(sourisY / (rect.height / 2)) * 25;

        images.style.transition = "transform 0.1s ease";
        images.style.transform =
            `perspective(600px) rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale3d(1.15, 1.15, 1.15) translateZ(30px)`;

    });

    // Retour à la position normale
    images.addEventListener("mouseleave", () => {

        images.style.transition = "transform 0.5s ease";

        images.style.transform =
            "perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)";

    });

}


// export function animationPhoto(images) {

//     images.style.transition = "transform 0.3s ease";

//     images.addEventListener("mouseenter", () => {
//         images.style.transform = "scale(1.1)";
//     });

//     images.addEventListener("mouseleave", () => {
//         images.style.transform = "scale(1)";
//     });

// }

export function animationBoutons(btnPrecedent, btnSuivant) {

    [btnPrecedent, btnSuivant].forEach((btn) => {

        btn.style.transition = "transform 0.3s ease";

        btn.addEventListener("mouseenter", () => {
            btn.style.transform = "scale(1.2)";
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });
}

export function zoomPhoto(images, photos, getIndex) {

    const bigPhotoBox = document.createElement("div");

    Object.assign(bigPhotoBox.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.9)",
        display: "none",
        justifyContent: "center",
        alignItems: "center",
        zIndex: "9999"
    });

    document.body.appendChild(bigPhotoBox);

    const grandePhoto = document.createElement("img");

    Object.assign(grandePhoto.style, {
        maxWidth: "90%",
        maxHeight: "90%",
        objectFit: "contain"
    });

    bigPhotoBox.appendChild(grandePhoto);

    images.addEventListener("click", () => {
        grandePhoto.src = photos[getIndex()];
        bigPhotoBox.style.display = "flex";
        document.body.style.overflow = "hidden";
    });

    bigPhotoBox.addEventListener("click", (event) => {
        if (event.target === bigPhotoBox) {
            bigPhotoBox.style.display = "none";
            document.body.style.overflow = "";
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            bigPhotoBox.style.display = "none";
            document.body.style.overflow = "";
        }
    });
}


