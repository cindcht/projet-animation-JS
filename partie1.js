// PARTIE 1 

export function animationPhoto(images) {

    images.style.transition = "transform 0.3s ease";

    images.addEventListener("mouseenter", () => {
        images.style.transform = "scale(1.1)";
    });

    images.addEventListener("mouseleave", () => {
        images.style.transform = "scale(1)";
    });
}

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