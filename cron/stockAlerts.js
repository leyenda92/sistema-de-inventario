require('dotenv').config();   // 🔴 OBLIGATORIO

const mysql = require('mysql2/promise');
const StockAlertService = require('../services/stockAlertService');

const pool = mysql.createPool({
  host: 'localhost',
  user: process.env.DB_USER,     // root
  password: process.env.DB_PASS, // vacío si no tiene
  database: 'sistema_inventario'
});

(async () => {
  const service = new StockAlertService(pool);
  await service.verificarStock();
  console.log('✅ Alertas de stock ejecutadas');
  process.exit();
})();
