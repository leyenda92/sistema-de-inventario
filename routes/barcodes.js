
const express = require('express');
const bwipjs = require('bwip-js');
const router = express.Router();

router.get('/:codigo', async (req, res) => {
  try {
    const png = await bwipjs.toBuffer({
      bcid: 'code128',
      text: req.params.codigo,
      scale: 3,
      height: 10
    });
    res.type('png').send(png);
  } catch (e) {
    res.status(500).send('Error generando código de barras');
  }
});

module.exports = router;
