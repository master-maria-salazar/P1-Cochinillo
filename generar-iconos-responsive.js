
const sharp = require("sharp");
const fs = require("fs/promises");
const path = require("path");

async function generarIconosResponsive() {
    const origen = path.join(process.cwd(), "img");
    const destino = path.join(process.cwd(), "img-optimizadas");

    const iconos = [
        "icon-tradicion",
        "icon-recetas",
        "icon-horno"
    ];

    const tamanos = [168, 336, 504];

    await fs.mkdir(destino, { recursive: true });

    console.log("GENERANDO ICONOS RESPONSIVE\n");

    for (const nombre of iconos) {

        const archivoOrigen = path.join(
            origen,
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
                destino,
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
                    effort: 6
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

    console.log("\nGeneración de iconos terminada.");
}

generarIconosResponsive().catch((error) => {
    console.error("\nERROR:", error.message);
    process.exitCode = 1;
});
