import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile} from 'remotion';
import {Background, Captions, Disclaimer, Panel16, TopPill, useFonts, useRealT, useT} from './brand';
import {EP, FPS, TOTAL_FRAMES, oldToNew} from './episode';
import {Vertical} from './Scenes';

const CAPTION_Y = 1240;

const Frame916: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill>
      <Background w={1080} h={1920} />
      <TopPill />
      <Vertical />
      <Captions words={EP.words} y={CAPTION_Y} />
      <Disclaimer y={1392} />
    </AbsoluteFill>
  );
};

const Frame169: React.FC = () => {
  useFonts();
  const t = useT();
  // no encerramento o painel some e o quadro vertical vai para o centro
  const k = interpolate(t, [EP.outroAt, EP.outroAt + 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ease = 1 - Math.pow(1 - k, 3);
  const S = 0.944;
  const x = 900 + (450 - 900) * ease;
  return (
    <AbsoluteFill>
      <Background w={1920} h={1080} />
      <Panel16 hideFrom={EP.outroAt} />
      <div style={{position: 'absolute', left: x, top: -256 + 40 * ease, width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0'}}>
        <Vertical />
        <Captions words={EP.words} y={CAPTION_Y} />
      </div>
    </AbsoluteFill>
  );
};

// Só o áudio: narração (+0,4 s), trilha baixa e efeitos leves
const AudioMix: React.FC = () => {
  const off = Math.round(EP.offset * FPS);
  const end = TOTAL_FRAMES;
  return (
    <AbsoluteFill>
      <Sequence from={off}><Audio src={staticFile('narracao.wav')} /></Sequence>
      <Audio src={staticFile('trilha.mp3')} volume={(f) => interpolate(f, [0, 30, end - 75, end], [0, 0.13, 0.13, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      {EP.whooshes.map((s, i) => (
        <Sequence key={'w' + i} from={Math.max(0, Math.round((oldToNew(s) + EP.offset - 0.18) * FPS))}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.32} /></Sequence>
      ))}
      {EP.pops.map((s, i) => (
        <Sequence key={'p' + i} from={Math.round((oldToNew(s) + EP.offset) * FPS)}><Audio src={staticFile('sfx/pop.wav')} volume={0.28} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition id="TercaV" component={Frame916} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="TercaH" component={Frame169} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="TercaAudio" component={AudioMix} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
  </>
);
