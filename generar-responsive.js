const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const carpetaOrigen = path.join(__dirname, "img");
const carpetaDestino = path.join(__dirname, "img-optimizadas");

const imagenes = [
    "hero-cochinillo.png",
    "receta-horno.png",
    "receta-creativa.png",
    "det1-preparacion.png",
    "det1-horno.png",
    "det1-resultado.png",
    "det2-preparacion.png",
    "det2-horno.png",
    "det2-resultado.png"
];

const anchos = [480, 800, 1200];

async function generarResponsive() {

    console.log("GENERANDO IMÁGENES RESPONSIVE\n");

    for (const imagen of imagenes) {

        const rutaOrigen = path.join(carpetaOrigen, imagen);
        const nombre = path.basename(imagen, path.extname(imagen));

        for (const ancho of anchos) {

            const rutaDestino = path.join(
                carpetaDestino,
                `${nombre}-${ancho}.webp`
            );

            await sharp(rutaOrigen)
                .resize({
                    width: ancho,
                    withoutEnlargement: true
                })
                .webp({
                    quality: 80
                })
                .toFile(rutaDestino);

            console.log(`${nombre}-${ancho}.webp`);
        }
    }

    console.log("\nGeneración responsive terminada.");
}

generarResponsive()
    .catch((error) => {
        console.error("Error:", error);
    });