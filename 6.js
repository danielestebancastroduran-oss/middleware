const express = require('express');
const app = express();

app.use(express.json());

// Simulación de base de datos
async function fetchDataFromDatabase() {
  return [
    { id: 1, nombre: "Juan" },
    { id: 2, nombre: "Maria" }
  ];
}

// Middleware async con try/catch
app.get('/async-data', async (req, res, next) => {
  try {
    const data = await fetchDataFromDatabase();
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Wrapper async
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Ruta usando wrapper
app.get('/better-async', asyncHandler(async (req, res) => {
  const data = await fetchDataFromDatabase();
  res.json(data);
}));

// Middleware de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error del servidor" });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
