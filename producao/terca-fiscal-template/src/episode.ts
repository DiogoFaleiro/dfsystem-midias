// Dados do episódio: troque este arquivo (e Scenes.tsx) a cada semana.
import words from './words-ep06.json';

export const EP = {
  number: '06',
  slug: 'apuracao-assistida',
  panelTheme: 'A Receita confere por você?',
  nextTopic: 'O seu estoque pode virar crédito de imposto',
  offset: 0.4, // narração entra 0,4 s depois do início
  voEnd: 99.12, // fim da última palavra (s, tempo da narração)
  tail: 2.9, // segura o final
  words: words as {w: string; s: number; e: number}[],
  outroAt: 90.5, // início do encerramento (tempo da narração)
  // marcas para efeitos sonoros (tempo da narração)
  whooshes: [6.2, 16.4, 30.3, 42.5, 51.75, 60.0, 66.6, 74.4, 81.8, 90.5, 97.3],
  pops: [3.3, 25.7, 27.8, 39.2, 47.2, 52.7, 53.8, 55.0, 68.1, 70.7, 82.9, 85.8, 87.8, 99.7],
};
// Emendas na narração: trechos regravados. Cada item liga um intervalo da gravação
// original (old) ao intervalo correspondente na gravação final (new). As cenas são
// escritas no tempo da gravação original; as legendas usam o tempo final.
export const SPLICES: {oldFrom: number; oldTo: number; newFrom: number; newTo: number}[] = [
  {oldFrom: 60.0, oldTo: 66.6, newFrom: 60.0, newTo: 66.0}, // trecho A (adiamento homologado em 21/12)
  {oldFrom: 90.36, oldTo: 100.56, newFrom: 89.76, newTo: 99.12}, // trecho B (encerramento)
];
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
