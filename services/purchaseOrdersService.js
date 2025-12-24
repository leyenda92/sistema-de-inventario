class PurchaseOrdersService {
  constructor(pool) {
    this.pool = pool;
  }

  async crearOrden(proveedorId, items) {
    const conn = await this.pool.getConnection();
    try {
      await conn.beginTransaction();

      const [orden] = await conn.execute(
        'INSERT INTO ordenes_compra (proveedor_id, fecha) VALUES (?, CURDATE())',
        [proveedorId]
      );

      let total = 0;

      for (const item of items) {
        total += item.cantidad * item.precio;

        await conn.execute(`
          INSERT INTO orden_compra_detalle
          (orden_compra_id, producto_id, cantidad, precio_unitario)
          VALUES (?, ?, ?, ?)
        `, [orden.insertId, item.productoId, item.cantidad, item.precio]);
      }

      await conn.execute(
        'UPDATE ordenes_compra SET total = ? WHERE id = ?',
        [total, orden.insertId]
      );

      await conn.commit();
      return orden.insertId;
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }
}

module.exports = PurchaseOrdersService;
