// Cifras en bucle, con el mismo ritmo que las de Inicio: cuentan de 0 a su valor una por una,
// se quedan fijas y el ciclo se repite mientras la franja esté en pantalla.
// Uso: data-cifras-bucle en el contenedor; cada hijo es una cifra (su <dd>, o la parte marcada con data-cifra). Sin JavaScript, o con menos movimiento, se ven fijas.
const CONTEO = 1100; // lo que tarda en contar cada cifra
const RESPIRO = 150; // antes de pasar a la siguiente
const PAUSA = 10000; // todas fijas antes de repetir
const SALIDA = 450; // desvanecido antes de repetir

const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));

function leer(item) {
  const el = item.matches('[data-cifra]') ? item : item.querySelector('[data-cifra]') || item.querySelector('dd'); // data-cifra: solo esa parte cuenta
  const texto = el.textContent.trim();
  const [numero] = texto.match(/\d[\d,]*(?:\.\d+)?/);
  const decimales = (numero.split('.')[1] || '').length;
  const valor = parseFloat(numero.replace(/,/g, ''));
  el.setAttribute('aria-label', texto);
  const pintar = (v) => {
    el.textContent = texto.replace(numero, v.toLocaleString('en-US', {
      minimumFractionDigits: decimales, maximumFractionDigits: decimales, useGrouping: numero.includes(','),
    }));
  };
  return { item, valor, pintar };
}

function contar({ item, valor, pintar }) {
  return new Promise((listo) => {
    pintar(0);
    item.classList.add('es-visible');
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min(1, Math.max(0, (ahora - inicio) / CONTEO));
      pintar(valor * (1 - (1 - t) ** 3));
      if (t < 1) requestAnimationFrame(paso); else listo();
    };
    requestAnimationFrame(paso);
  });
}

async function iniciar(franja) {
  const cifras = Array.from(franja.children).map(leer);
  let enPantalla = false;
  let avisar = null;
  const esperarEnPantalla = () => (enPantalla ? Promise.resolve() : new Promise((listo) => { avisar = listo; }));

  franja.classList.add('cifras-bucle');
  new IntersectionObserver((entradas) => {
    enPantalla = entradas[entradas.length - 1].isIntersecting;
    if (enPantalla && avisar) { avisar(); avisar = null; }
  }, { threshold: 0.35 }).observe(franja);

  while (true) {
    await esperarEnPantalla();
    for (const cifra of cifras) {
      await contar(cifra);
      await esperar(RESPIRO);
    }
    await esperar(PAUSA);
    await esperarEnPantalla();
    cifras.forEach(({ item }) => item.classList.remove('es-visible'));
    await esperar(SALIDA);
  }
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-cifras-bucle]').forEach(iniciar);
}
