const sharp = require("sharp");
const fs = require("fs/promises");
const path = require("path");

const origen = path.join(__dirname, "img", "logo-cochinillo.png");
const destino = path.join(__dirname, "img-optimizadas");

async function generarLogos() {

    await fs.mkdir(destino, { recursive: true });

    console.log("GENERANDO LOGOS RESPONSIVE\n");

    // Versión 1x
    const logo180 = path.join(
        destino,
        "logo-cochinillo-180.webp"
    );

    await sharp(origen)
        .resize({
            width: 180,
            withoutEnlargement: true
        })
        .webp({
            quality: 80,
            effort: 6,
            alphaQuality: 100
        })
        .toFile(logo180);

    const datos180 = await fs.stat(logo180);

    console.log(
        `Logo 180: ${(datos180.size / 1024).toFixed(2)} KB`
    );


    // Versión 2x
    const logo360 = path.join(
        destino,
        "logo-cochinillo-360.webp"
    );

    await sharp(origen)
        .resize({
            width: 360,
            withoutEnlargement: true
        })
        .webp({
            quality: 72,
            effort: 6,
            alphaQuality: 100
        })
        .toFile(logo360);

    const datos360 = await fs.stat(logo360);

    console.log(
        `Logo 360: ${(datos360.size / 1024).toFixed(2)} KB`
    );

    console.log("\nGeneración de logos terminada correctamente.");
}

generarLogos().catch((error) => {
    console.error("\nERROR:", error.message);
    process.exitCode = 1;
});