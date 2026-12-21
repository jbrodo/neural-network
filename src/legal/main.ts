import '../style.css';
import { loadDone, saveDone } from '../course/progress';

const status = document.querySelector('#stored');
const clear = document.querySelector<HTMLButtonElement>('#clear');

function show(): void {
  const n = loadDone().size;
  status!.textContent =
    n === 0
      ? 'In questo browser non è salvato nulla.'
      : `In questo browser ${n === 1 ? 'è salvata 1 lezione fatta' : `sono salvate ${n} lezioni fatte`}.`;
  clear!.disabled = n === 0;
}

if (status && clear) {
  clear.onclick = () => {
    saveDone(new Set());
    show();
  };
  show();
}
