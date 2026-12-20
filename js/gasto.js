/* HU4: Gasto rápido desde Inicio, en máximo 3 toques (Gasto rápido → bucket → Guardar gasto).
   Pantalla 5 de docs/03-figma.md. Ya vienen elegidos Comida y $3.50, como en el Figma.
   Solo se puede gastar de buckets Libre: lo Bloqueado ya tiene destino. */
const GastoRapido = (function () {
  const MONTOS = [100, 200, 350];        // $1, $2, $3.50 (montos rápidos del Figma)
  let elegido = { bucket: 'comida', monto: 350 };

  function bucketsLibres() {
    return Modelo.buckets().filter(function (b) { return b.estado === 'libre'; });
  }

  function dibujar() {
    Ui.dibujarChips(document.getElementById('gasto-buckets'),
      bucketsLibres().map(function (b) { return { valor: b.id, texto: b.nombre }; }),
      elegido.bucket, function (v) { elegido.bucket = v; dibujar(); });
    Ui.dibujarChips(document.getElementById('gasto-montos'),
      MONTOS.map(function (c) { return { valor: String(c), texto: Ui.dinero(c).replace('.00', '') }; }),
      String(elegido.monto), function (v) { elegido.monto = Number(v); dibujar(); });
    document.getElementById('gasto-monto').textContent = Ui.dinero(elegido.monto);
    document.getElementById('gasto-error').textContent = '';
  }

  // Abre la hoja. "bucketId" sirve para abrirla con un bucket ya elegido (HU5, desde el detalle).
  function abrir(bucketId) {
    const libres = bucketsLibres();
    const preferido = bucketId || 'comida';
    elegido = {
      bucket: libres.some(function (b) { return b.id === preferido; }) ? preferido : libres[0].id,
      monto: 350
    };
    dibujar();
    Ui.abrirHoja('hoja-gasto');
  }

  function guardar() {
    const b = Modelo.bucket(elegido.bucket);
    // Mensaje que dice cómo corregir (lectura fácil, W3C COGA).
    if (elegido.monto > b.saldo) {
      document.getElementById('gasto-error').textContent =
        b.nombre + ' solo tiene ' + Ui.dinero(b.saldo) + ' libres. Elige un monto menor u otro bucket.';
      return;
    }
    Modelo.agregar({
      tipo: 'gasto', titulo: 'Gasto en ' + b.nombre, monto: -elegido.monto,
      cambios: [{ bucket: b.id, centavos: -elegido.monto }]
    });
    Ui.cerrarHoja();
    refrescar();
    Ui.aviso('Gasto guardado: ' + Ui.dinero(elegido.monto) + ' en ' + b.nombre);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('gasto-guardar').addEventListener('click', guardar);
    document.getElementById('inicio-gasto-rapido').addEventListener('click', function () { abrir(); });
  });

  return { abrir: abrir };
})();
