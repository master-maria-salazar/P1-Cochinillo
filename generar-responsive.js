const sharp = require("sharp");
const fs = require("fs/promises");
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

// Se ajusta la calidad solo en las dos imágenes señaladas por Lighthouse.
// El resto conserva la calidad original de 80.
const calidadPorImagen = {
    "receta-horno.png": 74,
    "receta-creativa.png": 74
};

async function generarResponsive() {
    await fs.mkdir(carpetaDestino, { recursive: true });

    console.log("GENERANDO IMÁGENES RESPONSIVE\n");

    for (const imagen of imagenes) {
        const rutaOrigen = path.join(carpetaOrigen, imagen);
        const nombre = path.basename(imagen, path.extname(imagen));
        const calidad = calidadPorImagen[imagen] || 80;

        try {
            await fs.access(rutaOrigen);
        } catch {
            throw new Error(
                `No se encuentra la imagen original: ${rutaOrigen}`
            );
        }

        console.log(`Procesando ${imagen} (calidad WebP: ${calidad})`);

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
                    quality: calidad,
                    effort: 6
                })
                .toFile(rutaDestino);

            const datos = await fs.stat(rutaDestino);

            console.log(
                `  ${nombre}-${ancho}.webp: ` +
                `${(datos.size / 1024).toFixed(2)} KB`
            );
        }

        console.log("------------------------------");
    }

    console.log("\nGeneración responsive terminada.");
}

generarResponsive().catch((error) => {
    console.error("\nERROR:", error.message);
    process.exitCode = 1;
});