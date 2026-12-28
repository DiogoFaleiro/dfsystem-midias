# Terça Fiscal: base Remotion da série

Código do vídeo semanal (motion graphics, 30 fps, 9:16 1080x1920 e 16:9 1920x1080).

## Toda semana
1. Copie esta pasta, rode `npm install`.
2. Troque **só** `src/episode.ts` (número, tema do painel, próximo tema, tempos) e `src/Scenes.tsx` (cenas do episódio).
3. Coloque em `public/` a `narracao.wav` (ou ajuste o nome em `src/Root.tsx`). A `trilha.mp3` oficial da série já está versionada (aprovada pelo Diogo no ep. 07, ElevenLabs Music): reutilize sem gerar outra. Não versionar a narração.
4. Tempos das palavras: transcrição do ElevenLabs (scribe) salva em `src/words-epNN.json` ({w,s,e}).
5. Se trechos da narração forem regravados, preencha `SPLICES` em `episode.ts` (cenas no tempo original, legendas no tempo final).
6. Conferência: `node stills.mjs TercaV ../stills 5 30 60 95` (bundle uma vez, vários quadros).
7. Render: `./render.sh` (áudio wav, 9:16 e 16:9 em sequência, --concurrency=2, --muted).
8. Áudio: loudnorm I=-14 TP=-1.5 LRA=11 (dois passos), AAC 192k; juntar com `-c copy -movflags +faststart`.

## Base fixa (não mudar por episódio)
- `src/brand.tsx`: cores, fontes locais (Poppins 800, Inter, JetBrains Mono), fundo com grade de pontos, topo "TERÇA FISCAL · EP", placar de etapas, legendas palavra a palavra, cartões, painel 16:9, aviso do contador. Ícones só Lucide (lucide-static).
- `src/Outro.tsx`: "Essa foi a TERÇA FISCAL", card "SEMANA QUE VEM", playlist, logo oficial montado em 4 partes + wordmark, "Até terça!".
- Logo: recortes do arquivo oficial `logo-dfsystem-branco.png` (nunca redesenhar).
- `public/tela-reforma.png`: tela real da ferramenta "Seu produto na Reforma" (dfsystem.com.br/#reforma).
- `public/sfx`: whoosh e pop sintetizados (ffmpeg), sem licença de terceiros.
