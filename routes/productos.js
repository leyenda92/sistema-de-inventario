const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const [rows] = await req.pool.execute(
    'SELECT codigo, nombre, stock_actual FROM productos'
  );
  res.json(rows);
});

module.exports = router;
