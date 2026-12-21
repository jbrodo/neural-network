// Raccoglie in un file i testi delle licenze delle librerie e dei font distribuiti con il sito.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const parts = [];
for (const [dir, info] of Object.entries(lock.packages)) {
  if (!dir || info.dev || info.optional) continue;
  const file = readdirSync(dir).find((f) => /^licen[sc]e/i.test(f));
  if (!file) throw new Error(`Licenza non trovata per ${dir}`);
  const name = dir.replace(/^.*node_modules\//, '');
  parts.push([`${name} ${info.version} (${info.license})`, readFileSync(`${dir}/${file}`, 'utf8')]);
}
for (const [name, file] of [
  ['Font Inter (OFL-1.1)', 'src/fonts/OFL-Inter.txt'],
  ['Font JetBrains Mono (OFL-1.1)', 'src/fonts/OFL-JetBrainsMono.txt'],
]) {
  parts.push([name, readFileSync(file, 'utf8')]);
}
const line = '='.repeat(72);
writeFileSync(
  'public/licenze-terze-parti.txt',
  parts.map(([name, text]) => `${line}\n${name}\n${line}\n\n${text.trim()}\n`).join('\n'),
);
console.log(`${parts.length} licenze raccolte`);
