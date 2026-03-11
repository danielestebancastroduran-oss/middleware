const express = require('express');
const app = express();

app.use(express.json());

// Validar una solicitud de creación de usuario
function validateUserCreation(req, res, next) {

  const { username, email, password } = req.body;

  if (!username || username.length < 3) {
    return res.status(400).json({
      error: 'El nombre de usuario debe tener al menos 3 caracteres'
    });
  }

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      error: 'Se requiere un correo electrónico válido'
    });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({
      error: 'La contraseña debe tener al menos 6 caracteres'
    });
  }

  next();
}

// Ruta
app.post('/api/users', validateUserCreation, (req, res) => {

  res.status(201).json({
    message: 'Usuario creado correctamente'
  });

});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});