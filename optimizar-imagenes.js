const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const carpetaOrigen = path.join(__dirname, "img");
const carpetaDestino = path.join(__dirname, "img-optimizadas");

if (!fs.existsSync(carpetaDestino)) {
    fs.mkdirSync(carpetaDestino);
}

const archivos = fs.readdirSync(carpetaOrigen);

async function optimizarImagenes() {

    console.log("OPTIMIZACIÓN DE IMÁGENES\n");

    for (const archivo of archivos) {

        const extension = path.extname(archivo).toLowerCase();

        if (![".png", ".jpg", ".jpeg"].includes(extension)) {
            continue;
        }

        const rutaOrigen = path.join(carpetaOrigen, archivo);

        const nombreSinExtension = path.basename(archivo, extension);

        const rutaDestino = path.join(
            carpetaDestino,
            `${nombreSinExtension}.webp`
        );

        const pesoOriginal = fs.statSync(rutaOrigen).size;

        await sharp(rutaOrigen)
            .webp({
                quality: 80
            })
            .toFile(rutaDestino);

        const pesoNuevo = fs.statSync(rutaDestino).size;

        const reduccion =
            ((pesoOriginal - pesoNuevo) / pesoOriginal) * 100;

        console.log(archivo);
        console.log(
            `Original: ${(pesoOriginal / 1024).toFixed(2)} KB`
        );
        console.log(
            `WebP: ${(pesoNuevo / 1024).toFixed(2)} KB`
        );
        console.log(
            `Reducción: ${reduccion.toFixed(2)} %`
        );
        console.log("--------------------------------");
    }
}

optimizarImagenes()
    .then(() => {
        console.log("\nOptimización terminada.");
    })
    .catch((error) => {
        console.error("Error durante la optimización:", error);
    });