const express = require('express');
const router = express.Router();

// 🔔 Stock bajo
router.get('/stock-bajo', async (req, res) => {
  try {
    const [rows] = await req.pool.execute(`
    SELECT codigo, nombre, stock_actual
    FROM productos
    WHERE stock_actual <= 5
  `);

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error verificando stock bajo' });
  }
});

router.post('/email', async (req, res) => {
  res.json({
    ok: true,
    mensaje: 'Alertas enviadas correctamente (simulado)'
  });
});

module.exports = router;
