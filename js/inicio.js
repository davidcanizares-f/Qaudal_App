/* HU2: Inicio. Muestra al abrir cuánto dinero libre hay y el estado de cada bucket
   (pantalla 1 de docs/03-figma.md). El estado va con ícono y texto, no solo con color. */
(function () {
  function etiquetaEstado(b) {
    return b.estado === 'libre'
      ? '<span class="estado estado-libre"><span class="punto" aria-hidden="true"></span>Libre</span>'
      : '<span class="estado estado-bloqueado">' + Ui.icono('candado') + 'Bloqueado</span>';
  }

  // Una tarjeta por bucket; al tocarla se abre su detalle (HU5).
  function tarjetaBucket(b) {
    return '<a class="bucket bucket-' + b.estado + '" href="#/detalle/' + b.id + '">' +
        '<span class="bucket-icono">' + Ui.icono(b.icono) + '</span>' +
        '<span class="bucket-nombre">' + Ui.texto(b.nombre) + etiquetaEstado(b) + '</span>' +
        '<span class="bucket-monto">' + Ui.dinero(b.saldo) + '</span>' +
      '</a>';
  }

  function dibujar() {
    const t = Modelo.totales();
    document.getElementById('inicio-fecha').textContent = Ui.hoy();
    document.getElementById('inicio-disponible').textContent = Ui.dinero(t.libre);
    document.getElementById('inicio-libre').textContent = Ui.dinero(t.libre);
    document.getElementById('inicio-bloqueado').textContent = Ui.dinero(t.bloqueado);
    document.getElementById('inicio-total').textContent = Ui.dinero(t.total);
    // Barra: qué parte del total está bloqueada y qué parte está libre.
    const parteBloqueada = t.total ? Math.round(t.bloqueado / t.total * 100) : 0;
    document.getElementById('inicio-barra-bloqueado').style.width = parteBloqueada + '%';
    document.getElementById('inicio-barra-libre').style.width = (100 - parteBloqueada) + '%';
    document.getElementById('inicio-buckets').innerHTML = Modelo.buckets().map(function (b) {
      return '<li>' + tarjetaBucket(b) + '</li>';
    }).join('');
  }

  registrarPantalla('inicio', dibujar);
  window.Inicio = { tarjetaBucket: tarjetaBucket, etiquetaEstado: etiquetaEstado };
})();
