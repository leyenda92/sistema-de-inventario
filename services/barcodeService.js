const bwipjs = require('bwip-js');

class BarcodeService {
  static generar(codigo) {
    return bwipjs.toBuffer({
      bcid: 'code128',
      text: codigo,
      scale: 3,
      height: 10
    });
  }
}

module.exports = BarcodeService;
