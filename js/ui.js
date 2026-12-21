/* Piezas comunes de la interfaz: íconos, formato de dinero y fechas.
   Los íconos son de línea, como en el Figma, y heredan el color del texto (currentColor). */
const Ui = (function () {
  // Trazos de cada ícono (cuadro de 24 × 24). Decorativos: el texto de al lado dice lo mismo.
  const TRAZOS = {
    casa: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    meta: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    bus: '<path d="M5 17V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11zM5 11h14M7 17v3M17 17v3"/><circle cx="8.5" cy="14" r="0.6"/><circle cx="15.5" cy="14" r="0.6"/>',
    comida: '<path d="M6 3v6a2 2 0 0 0 4 0V3M8 11v10M18 21V3c-2 1.5-3 4-3 7.5h3"/>',
    bolsa: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
    ingreso: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    mover: '<path d="M7 7h12M15 3l4 4-4 4M17 17H5M9 13l-4 4 4 4"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    historial: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6M3 4v4.5h4.5M12 8v4l3 2"/>',
    candado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
    atras: '<path d="M15 5l-7 7 7 7"/>',
    deshacer: '<path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    alerta: '<path d="M12 3.5 2.5 20h19zM12 10v4.5M12 17.5v.01"/>',
    repetir: '<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    campana: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>'
  };

  function icono(nombre, clase) {
    return '<svg class="icono ' + (clase || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      (TRAZOS[nombre] || '') + '</svg>';
  }

  // Cambia cada <span data-icono="nombre"> del HTML por su ícono.
  function ponerIconos(raiz) {
    raiz.querySelectorAll('[data-icono]').forEach(function (el) {
      el.innerHTML = icono(el.dataset.icono);
    });
  }

  // 21450 → "$214.50". Con signo: −350 → "−$3.50" y 30000 → "+$300.00" (signo menos tipográfico).
  function dinero(centavos, conSigno) {
    const valor = Math.abs(centavos);
    const texto = '$' + Math.floor(valor / 100) + '.' + String(valor % 100).padStart(2, '0');
    if (!conSigno || centavos === 0) return texto;
    return (centavos < 0 ? '−' : '+') + texto;
  }

  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  // "2026-10-17T11:05" → "17 oct, 11:05" (formato del Figma).
  function fechaCorta(iso) {
    const mes = MESES[Number(iso.slice(5, 7)) - 1];
    return Number(iso.slice(8, 10)) + ' ' + mes + ', ' + iso.slice(11, 16);
  }

  // Fecha de hoy para el encabezado de Inicio: "Dom 20 dic".
  function hoy() {
    const d = new Date();
    return DIAS[d.getDay()] + ' ' + d.getDate() + ' ' + MESES[d.getMonth()];
  }

  // Escapa texto antes de ponerlo en el HTML.
  function texto(valor) {
    return String(valor).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------- Hojas inferiores (Gasto rápido, Mover dinero) ---------- */
  let hojaAbierta = null, quienAbrio = null;

  function abrirHoja(id) {
    quienAbrio = document.activeElement;
    hojaAbierta = document.getElementById(id);
    hojaAbierta.hidden = false;
    const titulo = hojaAbierta.querySelector('h2');
    titulo.tabIndex = -1;
    titulo.focus();
  }

  function cerrarHoja() {
    if (!hojaAbierta) return;
    hojaAbierta.hidden = true;
    hojaAbierta = null;
    if (quienAbrio && document.body.contains(quienAbrio)) quienAbrio.focus();
  }

  // Grupo de chips (bucket o monto): uno elegido a la vez, marcado con ✓ y aria-pressed.
  function dibujarChips(contenedor, opciones, elegido, alElegir) {
    contenedor.innerHTML = opciones.map(function (o) {
      const si = o.valor === elegido;
      return '<button type="button" class="chip' + (si ? ' elegido' : '') + '" aria-pressed="' + si + '" data-valor="' + o.valor + '">' +
        (si ? icono('check') : '') + texto(o.texto) + '</button>';
    }).join('');
    contenedor.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () { alElegir(chip.dataset.valor); });
    });
  }

  /* ---------- Aviso de confirmación ---------- */
  // Queda en pantalla hasta tocar la X (Encuesta P12: 10 de 34 dudaron si la acción se hizo).
  // "alDeshacer" muestra el botón Deshacer (al mover dinero, como en el Figma).
  // "esProblema" cambia el check por un ícono de alerta, para no confirmar algo que no se hizo.
  let deshacerActual = null;

  function aviso(mensaje, alDeshacer, esProblema) {
    const capa = document.getElementById('aviso');
    document.querySelector('#aviso .aviso-icono').innerHTML = icono(esProblema ? 'alerta' : 'check');
    document.getElementById('aviso-texto').textContent = mensaje;
    const deshacer = document.getElementById('aviso-deshacer');
    deshacerActual = alDeshacer || null;
    deshacer.hidden = !alDeshacer;
    capa.hidden = false;
    document.getElementById('aviso-cerrar').focus();
  }

  function cerrarAviso() {
    document.getElementById('aviso').hidden = true;
    deshacerActual = null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-cerrar-hoja]').forEach(function (el) { el.addEventListener('click', cerrarHoja); });
    document.getElementById('aviso-cerrar').addEventListener('click', cerrarAviso);
    document.getElementById('aviso-deshacer').addEventListener('click', function () {
      const fn = deshacerActual;
      cerrarAviso();
      if (fn) fn();
    });
    // Escape cierra la hoja o el aviso; al cambiar de pantalla se cierran los dos.
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (hojaAbierta) cerrarHoja(); else cerrarAviso();
    });
    window.addEventListener('hashchange', function () { cerrarHoja(); cerrarAviso(); });
  });

  return { icono, ponerIconos, dinero, fechaCorta, hoy, texto, abrirHoja, cerrarHoja, dibujarChips, aviso, cerrarAviso };
})();
