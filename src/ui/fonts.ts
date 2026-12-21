import '../style.css';

/** Famiglie di caratteri incluse nel sito (`src/fonts`), da usare anche nei testi disegnati su canvas. */
export const SANS = "'Inter Variable', system-ui, sans-serif";
export const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

// Un canvas non si ridisegna da solo quando arriva il font: lo si aspetta prima di
// eseguire la pagina, ma al massimo un secondo. Se non arriva si usa quello di sistema.
await Promise.race([
  Promise.allSettled([document.fonts.load(`12px ${SANS}`, 'aα'), document.fonts.load(`12px ${MONO}`, 'aα')]),
  new Promise((resolve) => setTimeout(resolve, 1000)),
]);
