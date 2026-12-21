/* HU6: Repartir un ingreso (pantalla 2 de docs/03-figma.md, tarea T1).
   Llega un reparto propuesto ("Igual que el mes pasado") y basta con tocar Confirmar reparto
   (Satisficing, Tidwell). Los botones − / + ajustan de a 5 % ($15.00 sobre $300.00), como en el Figma.
   Si la suma no es 100 %, el aviso dice cuánto falta o sobra y Confirmar reparto queda deshabilitado (H1). */
(function () {
  const PASO = 5;           // por ciento
  let porcentajes = {};     // bucketId → porcentaje del reparto que se está armando

  function centavosDe(pct) {
    return Math.round(Modelo.ingreso().monto * pct / 100);
  }

  function sumaPorcentajes() {
    return Object.keys(porcentajes).reduce(function (s, id) { return s + porcentajes[id]; }, 0);
  }

  function dibujarTotal() {
    const ingreso = Modelo.ingreso().monto;
    const suma = sumaPorcentajes();
    const asignado = centavosDe(suma);
    const chip = document.getElementById('reparto-chip');
    const total = document.getElementById('reparto-total');
    const confirmar = document.getElementById('reparto-confirmar');
    if (suma === 100) {
      chip.className = 'chip-total chip-ok';
      chip.innerHTML = Ui.icono('check') + '100% asignado';
      total.textContent = 'Total ' + Ui.dinero(ingreso);
    } else {
      const diferencia = Math.abs(asignado - ingreso);
      chip.className = 'chip-total chip-alerta';
      chip.innerHTML = Ui.icono('alerta') + (suma > 100 ? 'Te pasaste ' : 'Falta ') +
        Ui.dinero(diferencia) + ' (' + Math.abs(suma - 100) + '%)';
      total.textContent = 'Asignado ' + Ui.dinero(asignado) + ' de ' + Ui.dinero(ingreso);
    }
    confirmar.disabled = suma !== 100;
  }

  function dibujarFilas() {
    const buckets = Modelo.buckets();
    // Barra de colores proporcional a cada parte (decorativa: cada fila dice lo mismo en texto).
    const base = Math.max(sumaPorcentajes(), 100);
    document.getElementById('reparto-barra').innerHTML = buckets.map(function (b) {
      return '<span class="tramo tramo-' + b.id + '" style="width:' + (porcentajes[b.id] / base * 100) + '%"></span>';
    }).join('');
    document.getElementById('reparto-filas').innerHTML = buckets.map(function (b) {
      const pct = porcentajes[b.id];
      return '<li class="fila-reparto">' +
          '<span class="reparto-nombre">' + Ui.texto(b.nombre) + '<span class="reparto-pct">' + pct + '%</span></span>' +
          '<button type="button" class="boton-circular" data-bucket="' + b.id + '" data-paso="-1"' +
            ' aria-label="Bajar ' + Ui.texto(b.nombre) + ' 5 %"' + (pct <= 0 ? ' disabled' : '') + '>' + Ui.icono('menos') + '</button>' +
          '<span class="reparto-monto">' + Ui.dinero(centavosDe(pct)) + '</span>' +
          '<button type="button" class="boton-circular boton-mas" data-bucket="' + b.id + '" data-paso="1"' +
            ' aria-label="Subir ' + Ui.texto(b.nombre) + ' 5 %"' + (pct >= 100 ? ' disabled' : '') + '>' + Ui.icono('mas') + '</button>' +
        '</li>';
    }).join('');
    document.querySelectorAll('#reparto-filas [data-paso]').forEach(function (boton) {
      boton.addEventListener('click', function () {
        porcentajes[boton.dataset.bucket] += Number(boton.dataset.paso) * PASO;
        dibujarFilas();
        // El foco vuelve al mismo botón para poder seguir ajustando.
        const igual = document.querySelector('#reparto-filas [data-bucket="' + boton.dataset.bucket + '"][data-paso="' + boton.dataset.paso + '"]');
        if (igual && !igual.disabled) igual.focus();
      });
    });
    dibujarTotal();
  }

  // Cada vez que se abre la pantalla parte del reparto del mes pasado.
  function usarMesPasado() {
    porcentajes = Object.assign({}, Modelo.ingreso().repartoAnterior);
    dibujarFilas();
  }

  function dibujar() {
    const ingreso = Modelo.ingreso();
    document.getElementById('reparto-ingreso').textContent = Ui.dinero(ingreso.monto);
    document.getElementById('reparto-etiqueta').textContent = ingreso.etiqueta;
    usarMesPasado();
  }

  function confirmar() {
    if (sumaPorcentajes() !== 100) return;
    const cambios = Modelo.buckets().map(function (b) {
      return { bucket: b.id, centavos: centavosDe(porcentajes[b.id]) };
    }).filter(function (c) { return c.centavos > 0; });
    const monto = Modelo.ingreso().monto;
    Modelo.agregar({ tipo: 'ingreso', titulo: 'Reparto de ingreso', monto: monto, cambios: cambios });
    // Vuelve a Inicio con las tarjetas ya actualizadas y, al llegar, muestra el aviso.
    window.addEventListener('hashchange', function () {
      Ui.aviso('Reparto confirmado: ' + Ui.dinero(monto));
    }, { once: true });
    irA('inicio');
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('reparto-mes-pasado').addEventListener('click', usarMesPasado);
    document.getElementById('reparto-confirmar').addEventListener('click', confirmar);
  });

  registrarPantalla('repartir', dibujar);
})();
