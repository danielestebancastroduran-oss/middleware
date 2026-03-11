// Middleware de autenticación
function authenticate(req, res, next) {

  const authHeader = req.headers.authorization;
  // Obtiene el encabezado Authorization de la petición

  if (!authHeader) {
    return res.status(401).send('Autenticación requerida');
    // Si no hay token → devuelve error 401
  }

  const token = authHeader.split(' ')[1];
  // Extrae el token (normalmente viene como: "Bearer token")

  // Verificar el token (ejemplo simplificado)
  if (token === 'secret-token') {

    // Autenticación exitosa
    req.user = { id: 123, username: 'john' };
    // Guarda información del usuario en la petición

    next(); 
    // Continúa hacia la siguiente función o ruta

  } else {

    res.status(403).send('Token inválido');
    // Si el token no es válido → error 403
  }
}


// Aplicar el middleware a una ruta específica
app.get('/api/protected', authenticate, (req, res) => {

  res.json({
    message: 'Datos protegidos',
    user: req.user
  });

});

