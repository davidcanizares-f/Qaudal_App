/* HU9: Mover dinero de un bucket libre a otro (pantalla 4 de docs/03-figma.md).
   Se abre desde el detalle de un bucket Libre. El aviso trae "Deshacer", como en el Figma:
   deshacer crea la reversión en el Historial, no borra el movimiento. */
(function () {
  const MONTOS = [500, 1000, 2000];     // $5, $10, $20 (montos rápidos del Figma)
  let origen = null;
  let elegido = { destino: null, monto: 1000 };

  // Destinos: los otros buckets, salvo Arriendo (como en el Figma: desde Transporte, Comida, Gastos y Ahorro).
  function destinos() {
    // Primero los Libre y después los Bloqueado, como en el Figma (Comida, Gastos, Ahorro).
    return Modelo.buckets().filter(function (b) { return b.id !== origen && b.id !== 'arriendo'; })
      .sort(function (x, y) { return (x.estado === 'libre' ? 0 : 1) - (y.estado === 'libre' ? 0 : 1); });
  }

  function dibujar() {
    const b = Modelo.bucket(origen);
    document.getElementById('mover-de').innerHTML = Ui.icono(b.icono) +
      '<span>De: ' + Ui.texto(b.nombre) + ', ' + Ui.dinero(b.saldo) + ' libre</span>';
    Ui.dibujarChips(document.getElementById('mover-destinos'),
      destinos().map(function (d) { return { valor: d.id, texto: d.nombre }; }),
      elegido.destino, function (v) { elegido.destino = v; dibujar(); });
    Ui.dibujarChips(document.getElementById('mover-montos'),
      MONTOS.map(function (c) { return { valor: String(c), texto: Ui.dinero(c).replace('.00', '') }; }),
      String(elegido.monto), function (v) { elegido.monto = Number(v); dibujar(); });
    document.getElementById('mover-monto').textContent = Ui.dinero(elegido.monto);
    document.getElementById('mover-boton-texto').textContent = 'Mover ' + Ui.dinero(elegido.monto);
    document.getElementById('mover-error').textContent = '';
  }

  function abrir() {
    origen = Detalle.actual();
    elegido = { destino: destinos()[0].id, monto: 1000 };
    dibujar();
    Ui.abrirHoja('hoja-mover');
  }

  function mover() {
    const de = Modelo.bucket(origen);
    const a = Modelo.bucket(elegido.destino);
    if (elegido.monto > de.saldo) {
      document.getElementById('mover-error').textContent =
        de.nombre + ' solo tiene ' + Ui.dinero(de.saldo) + ' libres. Elige un monto menor.';
      return;
    }
    const mov = Modelo.agregar({
      tipo: 'mover', titulo: 'Mover a ' + a.nombre, monto: elegido.monto, de: de.id, a: a.id,
      cambios: [{ bucket: de.id, centavos: -elegido.monto }, { bucket: a.id, centavos: elegido.monto }]
    });
    Ui.cerrarHoja();
    refrescar();
    Ui.aviso('Moviste ' + Ui.dinero(elegido.monto) + ' a ' + a.nombre, function () {
      const r = Modelo.revertir(mov.id);
      refrescar();
      if (r.ok) Ui.aviso('Movimiento revertido');
      else Ui.aviso('No se pudo deshacer: ' + r.bucket.nombre + ' ya no tiene ese dinero libre.', null, true);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('detalle-mover').addEventListener('click', abrir);
    document.getElementById('mover-confirmar').addEventListener('click', mover);
  });
})();
