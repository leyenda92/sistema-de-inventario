const nodemailer = require('nodemailer');

class StockAlertService {
  constructor(pool) {
    this.pool = pool;
    this.mailer = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.ALERT_EMAIL,
        pass: process.env.ALERT_EMAIL_PASS
      }
    });
  }

  async verificarStock() {
    const [productos] = await this.pool.execute(`
      SELECT id, nombre, stock_actual
      FROM productos
      WHERE stock_actual <= 5
    `);

    for (const p of productos) {
      await this.enviarAlerta(p);
    }
  }

  async enviarAlerta(producto) {
    await this.mailer.sendMail({
      from: 'Inventario <alertas@inventario.com>',
      to: 'prueba2@gmail.com',
      subject: `🚨 Stock bajo: ${producto.nombre}`,
      text: `El producto ${producto.nombre} tiene stock ${producto.stock_actual}`
    });

    await this.pool.execute(`
      INSERT INTO alertas_stock (producto_id, stock_actual, enviado)
      VALUES (?, ?, true)
    `, [producto.id, producto.stock_actual]);
  }
}

module.exports = StockAlertService;
