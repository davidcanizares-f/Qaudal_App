/* Detalle de bucket (pantalla 3 de docs/03-figma.md): saldo, parte libre y bloqueada, y sus movimientos.
   HU5: desde aquí también se registra un gasto, con el bucket ya elegido
   (Encuesta P6: 7 de 34 buscaron el gasto primero en la tarjeta del bucket). */
(function () {
  let actual = null;   // id del bucket que se está mostrando

  function dibujar(id) {
    const b = Modelo.bucket(id) || Modelo.buckets()[0];
    actual = b.id;
    const libre = b.estado === 'libre' ? b.saldo : 0;
    const bloqueado = b.estado === 'libre' ? 0 : b.saldo;
    document.getElementById('detalle-nombre').textContent = b.nombre;
    document.getElementById('detalle-estado').innerHTML = b.estado === 'libre'
      ? '<span class="punto" aria-hidden="true"></span>Libre'
      : Ui.icono('candado') + 'Bloqueado';
    document.getElementById('detalle-estado').className = 'estado-detalle ' + (b.estado === 'libre' ? 'es-libre' : 'es-bloqueado');
    document.getElementById('detalle-saldo').textContent = Ui.dinero(b.saldo);
    document.getElementById('detalle-libre').textContent = Ui.dinero(libre);
    document.getElementById('detalle-bloqueado').textContent = Ui.dinero(bloqueado);
    // Solo se gasta (y se mueve) desde un bucket Libre: lo Bloqueado ya tiene destino.
    document.getElementById('detalle-acciones').hidden = b.estado !== 'libre';

    // Movimientos que tocaron este bucket, con lo que sumaron o restaron a él.
    const propios = Modelo.movimientos().filter(function (m) {
      return m.cambios.some(function (c) { return c.bucket === b.id; });
    });
    document.getElementById('detalle-movimientos').innerHTML = propios.length
      ? propios.map(function (m) {
          const delta = m.cambios.filter(function (c) { return c.bucket === b.id; })
            .reduce(function (suma, c) { return suma + c.centavos; }, 0);
          return Historial.fila(m, Ui.dinero(delta, true));
        }).join('')
      : '<li class="vacio">Todavía no hay movimientos en este bucket.</li>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('detalle-gasto-rapido').addEventListener('click', function () {
      GastoRapido.abrir(actual);
    });
  });

  registrarPantalla('detalle', dibujar);
  window.Detalle = { actual: function () { return actual; } };
})();
