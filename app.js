const express = require('express');
const mysql = require('mysql2/promise');

const productosRoutes = require('./routes/productos');
const integrationRoutes = require('./routes/integration');
const barcodeRoutes = require('./routes/barcodes');
const alertasRoutes = require('./routes/alertas');

const app = express();
const PORT = 3000;

app.use(express.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'sistema_inventario'
});

app.use((req, res, next) => {
  req.pool = pool;
  next();
});

/* RUTAS */
app.use('/api/productos', productosRoutes);

app.use('/api/integration', integrationRoutes);
app.use('/barcodes', barcodeRoutes);

app.use('/api/alertas', alertasRoutes);

/* FRONTEND */
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
});
