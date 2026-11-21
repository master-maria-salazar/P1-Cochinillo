const sharp = require("sharp");
const path = require("path");

const origen = path.join(__dirname, "img", "logo-cochinillo.png");
const destino = path.join(__dirname, "img-optimizadas");

async function generarLogos() {

    await sharp(origen)
        .resize({
            width: 180,
            withoutEnlargement: true
        })
        .webp({
            quality: 80
        })
        .toFile(path.join(destino, "logo-cochinillo-180.webp"));

    await sharp(origen)
        .resize({
            width: 360,
            withoutEnlargement: true
        })
        .webp({
            quality: 80
        })
        .toFile(path.join(destino, "logo-cochinillo-360.webp"));

    console.log("Versiones 1x y 2x del logo creadas correctamente.");
}

generarLogos()
    .catch((error) => {
        console.error("Error:", error);
    });