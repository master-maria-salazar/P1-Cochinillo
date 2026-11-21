const sharp = require("sharp");
const path = require("path");

const origen = path.join(__dirname, "img", "receta-horno.png");
const destino = path.join(
    __dirname,
    "img-optimizadas",
    "receta-horno-mobile.webp"
);

sharp(origen)
    .resize({
        width: 600,
        height: 800,
        fit: "cover",
        position: "centre"
    })
    .webp({
        quality: 80
    })
    .toFile(destino)
    .then(() => {
        console.log("Imagen móvil creada correctamente.");
    })
    .catch((error) => {
        console.error("Error:", error);
    });