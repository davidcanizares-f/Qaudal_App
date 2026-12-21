/* Modelo de datos de Qaudal (HU3: cerrar y reabrir la app sin perder nada).
   - Todo se guarda en localStorage con js/datos.js, bajo la clave 'estado'.
   - El dinero se guarda en CENTAVOS (enteros): $3.50 = 350. Así las sumas siempre cuadran
     (con decimales, 0.1 + 0.2 no da 0.3).
   - Cada acción (repartir, gastar, mover) agrega un movimiento al historial con la lista de
     "cambios" que hizo en cada bucket. Revertir agrega el movimiento inverso: nada se borra
     ("Nada se borra. Si te equivocas, reviértelo y quedan los dos registros", docs/03-figma.md). */
const Modelo = (function () {
  const CLAVE = 'estado';
  const VERSION = 1;

  // Datos iniciales: los mismos del Figma (docs/03-figma.md), para que T1, T2 y T3 empiecen igual
  // que en las pruebas del P2.
  function semilla() {
    return {
      version: VERSION,
      buckets: [
        { id: 'arriendo', nombre: 'Arriendo', icono: 'casa', estado: 'bloqueado', saldo: 25000 },
        { id: 'ahorro', nombre: 'Ahorro', icono: 'meta', estado: 'bloqueado', saldo: 12000 },
        { id: 'transporte', nombre: 'Transporte', icono: 'bus', estado: 'libre', saldo: 3600 },
        { id: 'comida', nombre: 'Comida', icono: 'comida', estado: 'libre', saldo: 7850 },
        { id: 'gastos', nombre: 'Gastos', icono: 'bolsa', estado: 'libre', saldo: 10000 }
      ],
      // El ingreso que llega para repartir (simulado: no hay conexión con el banco).
      ingreso: {
        monto: 30000,
        etiqueta: 'Mesada quincenal, 17 oct',
        repartoAnterior: { arriendo: 40, ahorro: 20, transporte: 10, comida: 15, gastos: 15 }
      },
      // Del más viejo al más nuevo. "cambios" dice cuánto sumó (+) o restó (−) a cada bucket.
      movimientos: [
        { id: 'm1', tipo: 'gasto', titulo: 'Bus', fecha: '2026-10-15T18:05', monto: -35,
          cambios: [{ bucket: 'transporte', centavos: -35 }] },
        { id: 'm2', tipo: 'gasto', titulo: 'Recarga tarjeta de transporte', fecha: '2026-10-16T07:50', monto: -500,
          cambios: [{ bucket: 'transporte', centavos: -500 }] },
        { id: 'm3', tipo: 'mover', titulo: 'Mover a Gastos', fecha: '2026-10-16T18:20', monto: 1500,
          de: 'ahorro', a: 'gastos', revertidoPor: 'm4',
          cambios: [{ bucket: 'ahorro', centavos: -1500 }, { bucket: 'gastos', centavos: 1500 }] },
        { id: 'm4', tipo: 'reversion', titulo: 'Reversión: vuelve a Ahorro', fecha: '2026-10-16T18:21', monto: 1500,
          revierteA: 'm3',
          cambios: [{ bucket: 'ahorro', centavos: 1500 }, { bucket: 'gastos', centavos: -1500 }] },
        { id: 'm5', tipo: 'gasto', titulo: 'Gasto en Comida', fecha: '2026-10-17T09:40', monto: -350,
          cambios: [{ bucket: 'comida', centavos: -350 }] },
        { id: 'm6', tipo: 'ingreso', titulo: 'Reparto de ingreso', fecha: '2026-10-17T10:15', monto: 30000,
          cambios: [
            { bucket: 'arriendo', centavos: 12000 }, { bucket: 'ahorro', centavos: 6000 },
            { bucket: 'transporte', centavos: 3000 }, { bucket: 'comida', centavos: 4500 },
            { bucket: 'gastos', centavos: 4500 }
          ] },
        { id: 'm7', tipo: 'mover', titulo: 'Mover a Comida', fecha: '2026-10-17T11:05', monto: 1000,
          de: 'transporte', a: 'comida',
          cambios: [{ bucket: 'transporte', centavos: -1000 }, { bucket: 'comida', centavos: 1000 }] }
      ],
      siguienteId: 8
    };
    // Nota: los saldos iniciales son los del Figma ($36.00, $78.50...). Los movimientos de ejemplo
    // también son del Figma y no tienen por qué sumar esos saldos: la app parte de ahí.
  }

  // Lee lo guardado; si no hay nada (primera vez) o es de otra versión, usa los datos iniciales.
  let estado = Datos.leer(CLAVE, null);
  if (!estado || estado.version !== VERSION) {
    estado = semilla();
    Datos.guardar(CLAVE, estado);
  }

  function guardar() {
    Datos.guardar(CLAVE, estado);
  }

  function buckets() { return estado.buckets; }
  function bucket(id) { return estado.buckets.find(function (b) { return b.id === id; }); }
  function ingreso() { return estado.ingreso; }

  // Inicio: "Libre" suma los buckets libres; "Bloqueado", los que ya tienen destino.
  function totales() {
    let libre = 0, bloqueado = 0;
    estado.buckets.forEach(function (b) {
      if (b.estado === 'libre') libre += b.saldo; else bloqueado += b.saldo;
    });
    return { libre: libre, bloqueado: bloqueado, total: libre + bloqueado };
  }

  // Del más nuevo al más viejo, como se muestran en el Historial.
  function movimientos() {
    // Si dos tienen la misma hora, va primero el que se hizo después (su id es mayor).
    return estado.movimientos.slice().sort(function (x, y) {
      if (x.fecha !== y.fecha) return x.fecha < y.fecha ? 1 : -1;
      return Number(y.id.slice(1)) - Number(x.id.slice(1));
    });
  }
  function movimiento(id) { return estado.movimientos.find(function (m) { return m.id === id; }); }

  // Revisa que ningún bucket quede en negativo. Devuelve el bucket que no alcanza, o null.
  function bucketSinSaldo(cambios) {
    for (let i = 0; i < cambios.length; i++) {
      const b = bucket(cambios[i].bucket);
      if (b.saldo + cambios[i].centavos < 0) return b;
    }
    return null;
  }

  // Fecha local "2026-12-20T18:30" (sin segundos ni zona), para ordenar y mostrar.
  function ahora() {
    const d = new Date();
    const dos = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + dos(d.getMonth() + 1) + '-' + dos(d.getDate()) +
      'T' + dos(d.getHours()) + ':' + dos(d.getMinutes()) + ':' + dos(d.getSeconds());
  }

  // Agrega un movimiento, aplica sus cambios a los buckets y guarda. Devuelve el movimiento.
  function agregar(datos) {
    const mov = Object.assign({ id: 'm' + estado.siguienteId, fecha: ahora() }, datos);
    estado.siguienteId += 1;
    mov.cambios.forEach(function (c) { bucket(c.bucket).saldo += c.centavos; });
    estado.movimientos.push(mov);
    guardar();
    return mov;
  }

  // Un movimiento se puede revertir si no fue revertido y si no es, él mismo, una reversión.
  function sePuedeRevertir(mov) {
    return mov.tipo !== 'reversion' && !mov.revertidoPor;
  }

  // Revertir: crea el movimiento inverso y marca el original. Nunca borra nada.
  // Devuelve { ok: true, reversion } o { ok: false, bucket } si algún bucket no tiene saldo para volver.
  function revertir(id) {
    const original = movimiento(id);
    if (!original || !sePuedeRevertir(original)) return { ok: false };
    const cambios = original.cambios.map(function (c) { return { bucket: c.bucket, centavos: -c.centavos }; });
    const falta = bucketSinSaldo(cambios);
    if (falta) return { ok: false, bucket: falta };
    // Un movimiento entre buckets no tiene signo; un gasto o un ingreso cambian de signo al revertirse.
    const monto = original.tipo === 'mover' ? original.monto : -original.monto;
    const reversion = agregar({
      tipo: 'reversion', titulo: 'Reversión de: ' + original.titulo, monto: monto,
      revierteA: original.id, cambios: cambios
    });
    original.revertidoPor = reversion.id;
    guardar();
    return { ok: true, reversion: reversion };
  }

  // Para reiniciar los datos de ejemplo entre participantes de una prueba (desde la consola: Modelo.reiniciar()).
  function reiniciar() {
    estado = semilla();
    guardar();
  }

  return {
    buckets, bucket, ingreso, totales, movimientos, movimiento,
    bucketSinSaldo, agregar, sePuedeRevertir, revertir, reiniciar
  };
})();
