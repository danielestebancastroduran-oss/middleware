const express = require('express');
const app = express();

// Puerto del servidor
const PORT = 3000;

// Middleware global
app.use((req, res, next) => {
  console.log("Hora de la petición:", new Date().toISOString());
  next();
});

// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor Express funcionando correctamente');
});

// Ruta de ejemplo
app.get('/users', (req, res) => {
  res.json({
    message: 'Lista de usuarios',
    users: ['Juan', 'María', 'Pedro']
  });
});

// Middleware para rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).send('Ruta no encontrada');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`servidor ejecutando en http://localhost:${PORT}`);
});