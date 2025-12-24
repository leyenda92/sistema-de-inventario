fetch('/api/productos')
  .then(r => r.json())
  .then(data => {
    const table = document.getElementById('productos');
    table.innerHTML = `
      <tr>
        <th>Producto</th>
        <th>Stock</th>
      </tr>
    `;

    data.forEach(p => {
      table.innerHTML += `
        <tr>
          <td>${p.nombre}</td>
          <td>${p.stock_actual}</td>
        </tr>
      `;
    });
  });
