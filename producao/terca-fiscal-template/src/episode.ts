// Dados do episódio: troque este arquivo (e Scenes.tsx) a cada semana.
import words from './words-ep07.json';

export const EP = {
  number: '07',
  slug: 'estoque-credito',
  panelTheme: 'Seu estoque vira crédito?',
  nextTopic: 'A nota de serviço do Simples mudou em janeiro',
  offset: 0.4, // narração entra 0,4 s depois do início
  voEnd: 103.04, // fim da última palavra (s, tempo da narração)
  tail: 2.9, // segura o final
  words: words as {w: string; s: number; e: number}[],
  outroAt: 94.32, // início do encerramento (tempo da narração)
  // marcas para efeitos sonoros (tempo da narração)
  whooshes: [8.3, 19.2, 37.76, 49.08, 60.16, 76.24, 80.96, 94.32, 100.0],
  pops: [4.96, 8.4, 14.8, 21.36, 27.12, 33.68, 40.08, 46.08, 51.28, 53.52, 58.12, 61.52, 64.0, 67.36, 69.36, 79.76, 82.04, 85.92, 90.32, 102.6],
};
// Emendas na narração (trechos regravados). Vazio = gravação única.
export const SPLICES: {oldFrom: number; oldTo: number; newFrom: number; newTo: number}[] = [];
const pw = (t: number, dir: 'n2o' | 'o2n') => {
  let shift = 0;
  for (const s of SPLICES) {
    const [a0, a1, b0, b1] = dir === 'n2o' ? [s.newFrom, s.newTo, s.oldFrom, s.oldTo] : [s.oldFrom, s.oldTo, s.newFrom, s.newTo];
    if (t < a0) return t + shift;
    if (t <= a1) return b0 + ((t - a0) / (a1 - a0)) * (b1 - b0);
    shift = b1 - a1;
  }
  return t + shift;
};
export const newToOld = (t: number) => pw(t, 'n2o');
export const oldToNew = (t: number) => pw(t, 'o2n');
export const FPS = 30;
export const TOTAL_FRAMES = Math.ceil((EP.offset + EP.voEnd + EP.tail) * FPS);
