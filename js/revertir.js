/* HU1: revertir un movimiento desde el Historial con un botón en su misma fila (tarea T3).
   Mejora 1 del P2: Encuesta P7 (2,88 de 4) y P8 (6 de 34 no encontraron cómo deshacer); E1 y E3.
   Revertir nunca borra: crea el movimiento inverso y la fila original queda "Revertido", sin botón.
   Se hace en 2 toques: pestaña Historial → Revertir. */
(function () {
  function revertir(id) {
    const r = Modelo.revertir(id);
    refrescar();
    if (r.ok) {
      Ui.aviso('Movimiento revertido');
    } else if (r.bucket) {
      Ui.aviso('No se pudo revertir: ' + r.bucket.nombre + ' ya no tiene ese dinero libre.', null, true);
    }
  }

  // El más reciente que todavía se puede revertir (para "Revertir último movimiento").
  function ultimoRevertible() {
    return Modelo.movimientos().find(Modelo.sePuedeRevertir) || null;
  }

  // Botón Revertir en cada fila que se puede revertir (no en las revertidas ni en las reversiones).
  Historial.usarAccion(function (mov) {
    if (!Modelo.sePuedeRevertir(mov)) return '';
    return '<button type="button" class="boton boton-revertir" data-revertir="' + mov.id + '"' +
      ' aria-label="Revertir ' + Ui.texto(mov.titulo) + ' ' + Historial.montoConFormato(mov) + '">Revertir</button>';
  });

  // Después de dibujar el Historial, muestra u oculta "Revertir último movimiento".
  registrarPantalla('historial', (function (dibujarLista) {
    return function () {
      dibujarLista();
      const ultimo = ultimoRevertible();
      const boton = document.getElementById('historial-revertir-ultimo');
      boton.hidden = !ultimo;
      if (ultimo) {
        boton.setAttribute('aria-label', 'Revertir último movimiento: ' + ultimo.titulo + ' ' + Historial.montoConFormato(ultimo));
        boton.dataset.revertir = ultimo.id;
      }
    };
  })(dibujantes.historial));

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('section[data-pantalla="historial"]').addEventListener('click', function (e) {
      const boton = e.target.closest('[data-revertir]');
      if (boton) revertir(boton.dataset.revertir);
    });
  });
})();
