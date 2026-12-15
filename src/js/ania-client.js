import { ANIA_ENDPOINT } from './ania-config.js';

export const SALUDO_ANIA =
  'Hola, soy ANIA de Motum. Te ayudo a encontrar la mejor solución para tu flota y a dejar todo listo para que un ejecutivo comercial te presente una cotización. ¿Qué tipo de unidades operas y qué te gustaría resolver?';

const MAX_MENSAJES = 16;
const TIMEOUT_MS = 30000;

const historial = [];
let leadRegistrado = false;

// Se conecta a initAniaWidget({ onSendMessage }). Devuelve el texto de ANIA.
// Si lanza un error, el widget muestra su aviso de "No pude enviar tu mensaje".
export async function enviarAAnia(texto) {
  if (!ANIA_ENDPOINT) {
    return 'ANIA todavía no está disponible. Mientras tanto, puedes usar el Cotizador o escribirnos desde Soporte y un ejecutivo comercial te atenderá.';
  }

  historial.push({ role: 'user', text: texto });
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);

  try {
    const r = await fetch(ANIA_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: historial.slice(-MAX_MENSAJES), leadRegistrado }),
      signal: ctl.signal
    });
    const data = await r.json().catch(() => ({}));

    if (!r.ok) {
      // El mensaje con error no debe quedar en el historial que ve el modelo.
      historial.pop();
      if (data && data.text) return data.text;
      throw new Error('ania_http_' + r.status);
    }

    const respuesta = data.text || 'No pude responder en este momento. ¿Puedes intentarlo de nuevo?';
    if (data.leadRegistrado) leadRegistrado = true;
    historial.push({ role: 'model', text: respuesta });
    return respuesta;
  } catch (e) {
    if (historial.length && historial[historial.length - 1].role === 'user') historial.pop();
    throw e;
  } finally {
    clearTimeout(timer);
  }
}
