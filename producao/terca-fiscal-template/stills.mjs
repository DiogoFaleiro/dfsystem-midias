// Quadros de checagem: bundle uma vez e renderStill de vários tempos.
// uso: node stills.mjs <TercaV|TercaH> <saida> t1 t2 ...   (t em segundos de vídeo)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [, , id, out, ...times] = process.argv;
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comp = await selectComposition({serveUrl, id, browserExecutable: '/usr/bin/google-chrome'});
for (const t of times) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(Number(t) * 30));
  const file = path.join(out, `${id}_${String(t).padStart(6, '0')}.jpg`);
  await renderStill({composition: comp, serveUrl, frame, output: file, imageFormat: 'jpeg', jpegQuality: 85, browserExecutable: '/usr/bin/google-chrome', scale: id === 'TercaV' ? 0.5 : 0.5});
  console.log(file);
}
