import express from 'express';

import routeUsuario from './app/routes/routes.usuario.js';
import routeAuth from './app/routes/routes.auth.js';

const app = express();
app.use(express.json());

app.use('/api', routeAuth);
app.use('/api', routeUsuario);


// Esta es una ruta de prueba para saber si funciona
app.get('/', (req, res) => {
  res.json({ message: 'Servidor de Titanes FC funcionando correctamente' });
});

const PORT = 3000;
// Aquí le decimos al servidor que empiece a escuchar
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});