// Importar el módulo de Express
import express from "express";
// Crear una instancia de la aplicación Express
const app = express();
// Middleware para poder procesar datos en formato JSON
app.use(express.json());
// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
res.send("🚀 Express funciondwdwa ando correctamente");
});


app.get("/usuario/:id/", (req, res) => {
res.send("🚀 Express funciondwdwa ando correctamente");
const id=req.params.id;
const usuario = {id: 1, nombre: "tete"};
res.json.usuario;
});
// Definir el puerto donde escuchará el servidor
const PORT = 3000;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});

// Ruta POST
app.post('/nuevo', (req, res) => {
res.send('Has hecho una petición POST');
});
// Ruta PUT
app.put('/actualizar', (req, res) => {
res.send('Has hecho una petición PUT');
});
// Ruta DELETE
app.delete('/borrar', (req, res) => {
res.send('Has hecho una petición DELETE');
});