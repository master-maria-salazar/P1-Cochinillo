const sharp = require("sharp");
const fs = require("fs/promises");
const path = require("path");

const carpetaOrigen = path.join(__dirname, "img");
const carpetaDestino = path.join(__dirname, "img-optimizadas");

const iconos = [
    "icon-tradicion",
    "icon-recetas",
    "icon-horno"
];

// Los iconos se muestran a 75 px en CSS.
// Se generan versiones para pantallas 1x, 2x y 3x.
const tamanos = [75, 150, 225];

async function generarIconosResponsive() {
    await fs.mkdir(carpetaDestino, { recursive: true });

    console.log("GENERANDO ICONOS RESPONSIVE\n");

    for (const nombre of iconos) {
        const archivoOrigen = path.join(
            carpetaOrigen,
            `${nombre}.png`
        );

        try {
            await fs.access(archivoOrigen);
        } catch {
            throw new Error(
                `No se encuentra la imagen original: ${archivoOrigen}`
            );
        }

        console.log(`Procesando ${nombre}.png`);

        for (const ancho of tamanos) {
            const archivoDestino = path.join(
                carpetaDestino,
                `${nombre}-${ancho}.webp`
            );

            await sharp(archivoOrigen)
                .resize({
                    width: ancho,
                    height: ancho,
                    fit: "inside",
                    withoutEnlargement: true
                })
                .webp({
                    quality: 80,
                    effort: 6,
                    alphaQuality: 100
                })
                .toFile(archivoDestino);

            const datos = await fs.stat(archivoDestino);

            console.log(
                `  ${nombre}-${ancho}.webp: ` +
                `${(datos.size / 1024).toFixed(2)} KB`
            );
        }

        console.log("------------------------------");
    }

    console.log("\nGeneración de iconos responsive terminada.");
}

generarIconosResponsive().catch((error) => {
    console.error("\nERROR:", error.message);
    process.exitCode = 1;
});