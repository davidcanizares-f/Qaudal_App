/* Historial (pantalla 6 de docs/03-figma.md): todos los movimientos, del más nuevo al más viejo.
   Nada se borra: una fila revertida queda tachada con "Revertido" y su reversión queda arriba. */
(function () {
  const ICONO_POR_TIPO = { ingreso: 'ingreso', gasto: 'bolsa', mover: 'mover', reversion: 'deshacer' };

  // Los movimientos entre buckets no llevan signo; los ingresos van con + y los gastos con −.
  function montoConFormato(mov) {
    let tipo = mov.tipo;
    if (tipo === 'reversion') tipo = Modelo.movimiento(mov.revierteA).tipo;
    return Ui.dinero(mov.monto, tipo !== 'mover');
  }

  function claseFila(mov) {
    if (mov.tipo === 'reversion') return 'fila-reversion';
    if (mov.revertidoPor) return 'fila-revertida';
    return '';
  }

  function insignia(mov) {
    if (mov.tipo === 'reversion') return '<span class="insignia insignia-reversion">' + Ui.icono('deshacer') + 'Reversión</span>';
    if (mov.revertidoPor) return '<span class="insignia insignia-revertido">' + Ui.icono('deshacer') + 'Revertido</span>';
    return '';
  }

  // Una fila de movimiento. "accion" es el HTML del botón de la derecha (HU1 agrega Revertir).
  function fila(mov, monto, accion) {
    return '<li class="movimiento ' + claseFila(mov) + '">' +
        '<span class="movimiento-icono">' + Ui.icono(ICONO_POR_TIPO[mov.tipo]) + '</span>' +
        '<span class="movimiento-texto">' +
          '<span class="movimiento-titulo">' + Ui.texto(mov.titulo) + '</span>' +
          '<span class="movimiento-meta">' + Ui.fechaCorta(mov.fecha) + insignia(mov) + '</span>' +
        '</span>' +
        '<span class="movimiento-derecha">' +
          '<span class="movimiento-monto' + (monto.charAt(0) === '+' ? ' positivo' : '') + '">' + monto + '</span>' +
          (accion || '') +
        '</span>' +
      '</li>';
  }

  // HU1 reemplaza esta función para agregar el botón Revertir en cada fila.
  let accionDeFila = function () { return ''; };

  function dibujar() {
    document.getElementById('historial-lista').innerHTML = Modelo.movimientos().map(function (m) {
      return fila(m, montoConFormato(m), accionDeFila(m));
    }).join('');
  }

  registrarPantalla('historial', dibujar);
  window.Historial = {
    fila: fila,
    montoConFormato: montoConFormato,
    usarAccion: function (fn) { accionDeFila = fn; }
  };
})();
