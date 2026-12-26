# Produção dos vídeos da Clínica das Finanças
Copie esta pasta para /root/v e instale lucide-static em /root/clinica (npm i lucide-static).
1. a/<peça>_f.wav: narração final. `src/tr.py` transcreve e `src/align.py` gera out/<peça>.json (tempo de cada palavra).
2. `src/sc_<peça>.js`: cenas. Cada elemento entra na palavra citada em data-i.
3. `python3 src/page.py <peça>`; `python3 src/render.py <peça> sheet folha.jpg [tempos]` para conferir quadros.
4. `src/audio.py` (função go): trilha sintetizada, efeitos e -14 LUFS. `go.sh`: render em partes, juntar com concat.
Peças: longo (16:9), s1 e s2 (9:16). Mude os tipos de cena a cada semana.
Quando o ElevenLabs devolve o tempo das palavras, use src/tempos.py no lugar de tr.py e align.py (exemplo: fa e fb, Shorts de 28 e 30/12/2026).

## Trilha (desde 26/12/2026)
O Diogo achou a trilha antiga (função music, em audio.py) melancólica. Não use mais. Use src/musica.py: `leve` (112 bpm, dó maior, marimba e cordas dedilhadas) ou `moderna` (104 bpm, ré maior, pulso contínuo).
Exemplo: `audio.go('s1', T, cortes, musica.moderna, vol=.11, duck=.66)`; para `leve`, `vol=.09`. A escolha dele fica no documento do projeto. Depois de mixar, transcreva o resultado com src/tr.py e confira se os números continuam claros.
