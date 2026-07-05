const { serveHTTP } = require("stremio-addon-sdk");
const addonInterface = require("./addon");

// Esta línea es la clave: le dice al addon que use el puerto que Render le asigne
const port = process.env.PORT || 10000;

serveHTTP(addonInterface, { port: port }).then(() => {
    console.log(`Addon corriendo en puerto ${port}`);
});