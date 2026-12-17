import { defineConfig } from 'vite';
import { resolve } from 'path';
import injectHTML from 'vite-plugin-html-inject';

export default defineConfig({
  base: './',
  plugins: [
    injectHTML()
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        nosotros: resolve(__dirname, 'nosotros.html'),
        socios: resolve(__dirname, 'socios.html'),
        productos: resolve(__dirname, 'productos.html'),
        soluciones: resolve(__dirname, 'soluciones.html'),
        enlaceFreightliner: resolve(__dirname, 'enlace-freightliner.html'),
        aseguradoras: resolve(__dirname, 'aseguradoras.html'),
        panelAseguradoras: resolve(__dirname, 'panel-aseguradoras.html'),
        casosExito: resolve(__dirname, 'casos-exito.html'),
        blog: resolve(__dirname, 'blog.html'),
        articulo: resolve(__dirname, 'articulo.html'),
        soporte: resolve(__dirname, 'soporte.html'),
        centroSoluciones: resolve(__dirname, 'centro-de-soluciones.html'),
        customerExperience: resolve(__dirname, 'customer-experience.html'),
        customerSuccess: resolve(__dirname, 'customer-success.html'), // redirige a customer-experience.html
        centroInteligencia: resolve(__dirname, 'centro-de-inteligencia.html'),
        servicioTecnico: resolve(__dirname, 'servicio-tecnico.html'),
        ania: resolve(__dirname, 'ania.html'),
        cotizador: resolve(__dirname, 'cotizador.html')
      }
    }
  },
  server: {
    port: 5173,
    open: true
  }
});