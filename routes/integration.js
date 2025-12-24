const express = require('express');
const router = express.Router();

router.get('/productos', async (req, res) => {
  const [rows] = await req.pool.execute(
    'SELECT codigo, nombre, stock_actual FROM productos'
  );
  res.json(rows);
});

router.post('/ventas', async (req, res) => {
  const { codigo, cantidad } = req.body;

  await req.pool.execute(`
    UPDATE productos
    SET stock_actual = stock_actual - ?
    WHERE codigo = ?
  `, [cantidad, codigo]);

  res.json({ ok: true });
});

module.exports = router;
