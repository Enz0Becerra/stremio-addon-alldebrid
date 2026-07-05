const { serveHTTP } = require("stremio-addon-sdk");
const addonInterface = require("./addon");

const port = process.env.PORT || 10000;

serveHTTP(addonInterface, {
    port: port,
    host: "0.0.0.0"  // <- esto es la clave, sin esto Render no puede enrutar tráfico externo al proceso
}).then(() => {
    console.log(`Addon corriendo en puerto ${port}, escuchando en 0.0.0.0`);
});