/** Lezioni segnate come fatte: l'unico dato che il sito salva, e solo nel browser di chi lo usa. */
const KEY = 'percorso-fatte';

/** Con lo spazio di archiviazione bloccato dal browser il percorso funziona lo stesso, senza ricordare. */
export function loadDone(): Set<string> {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

/** Senza lezioni segnate non resta nulla nel browser. */
export function saveDone(done: Set<string>): void {
  try {
    if (done.size) localStorage.setItem(KEY, JSON.stringify([...done]));
    else localStorage.removeItem(KEY);
  } catch {
    // Archiviazione non disponibile: il segno vale fino alla chiusura della pagina.
  }
}
