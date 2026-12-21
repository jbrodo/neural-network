import { defineConfig, type Plugin } from 'vite';
import { fileURLToPath } from 'node:url';

/**
 * Il browser rifiuta tutto ciò che non arriva dal sito stesso: niente script, font o richieste
 * di terzi, nemmeno per errore. Solo nella build, perché il server di sviluppo usa script inline.
 * `unsafe-inline` per gli stili serve a lil-gui e agli attributi style; `data:` alle sue icone.
 */
const CSP = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const privacyHeaders: Plugin = {
  name: 'privacy-headers',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
  ],
};

export default defineConfig({
  plugins: [privacyHeaders],
  base: './',
  worker: { format: 'es' },
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL('./index.html', import.meta.url)),
        piano: fileURLToPath(new URL('./piano.html', import.meta.url)),
        optimizers: fileURLToPath(new URL('./optimizers.html', import.meta.url)),
        init: fileURLToPath(new URL('./init.html', import.meta.url)),
        saliency: fileURLToPath(new URL('./saliency.html', import.meta.url)),
        gan: fileURLToPath(new URL('./gan.html', import.meta.url)),
        rl: fileURLToPath(new URL('./rl.html', import.meta.url)),
        mnist: fileURLToPath(new URL('./mnist.html', import.meta.url)),
        fashion: fileURLToPath(new URL('./fashion.html', import.meta.url)),
        iris: fileURLToPath(new URL('./iris.html', import.meta.url)),
        regression: fileURLToPath(new URL('./regression.html', import.meta.url)),
        cnn: fileURLToPath(new URL('./cnn.html', import.meta.url)),
        autoencoder: fileURLToPath(new URL('./autoencoder.html', import.meta.url)),
        rnn: fileURLToPath(new URL('./rnn.html', import.meta.url)),
        validation: fileURLToPath(new URL('./validation.html', import.meta.url)),
        adversarial: fileURLToPath(new URL('./adversarial.html', import.meta.url)),
        calibration: fileURLToPath(new URL('./calibration.html', import.meta.url)),
        gnn: fileURLToPath(new URL('./gnn.html', import.meta.url)),
        diffusion: fileURLToPath(new URL('./diffusion.html', import.meta.url)),
        bpe: fileURLToPath(new URL('./bpe.html', import.meta.url)),
        contrastive: fileURLToPath(new URL('./contrastive.html', import.meta.url)),
        interp: fileURLToPath(new URL('./interp.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy.html', import.meta.url)),
        licenze: fileURLToPath(new URL('./licenze.html', import.meta.url)),
        transformer: fileURLToPath(new URL('./transformer.html', import.meta.url)),
      },
    },
  },
});
