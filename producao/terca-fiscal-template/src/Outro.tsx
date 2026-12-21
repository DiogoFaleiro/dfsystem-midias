// Encerramento padrão da série (igual em todo episódio; o tema vem de EP.nextTopic)
import React from 'react';
import {interpolate} from 'remotion';
import {C, F, Icon, LogoIconPiece, LogoWordmark, Mono, Pop, clamp01, useSpring, useT} from './brand';
import {EP} from './episode';

export const Outro: React.FC<{logoAt: number; byeAt: number}> = ({logoAt, byeAt}) => {
  const t = useT();
  const a = EP.outroAt;
  const p0 = useSpring(logoAt, 12, 0.8);
  const p1 = useSpring(logoAt + 0.09, 12, 0.8);
  const p2 = useSpring(logoAt + 0.18, 12, 0.8);
  const p3 = useSpring(logoAt + 0.27, 12, 0.8);
  const pieces = [p0, p1, p2, p3];
  const wm = useSpring(logoAt + 0.45, 18);
  if (t < a - 0.1) return null;
  const phase1 = interpolate(t, [logoAt - 0.5, logoAt], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const glow = clamp01((t - logoAt - 0.3) / 0.6);
  const SIZE = 300;
  const dirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  return (
    <>
      {phase1 > 0 && (
        <div style={{opacity: phase1}}>
          <Pop at={a + 0.05} style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center'}}>
            <Mono size={30} style={{letterSpacing: 8}}>ESSA FOI A</Mono>
          </Pop>
          <Pop at={a + 0.6} style={{position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', fontFamily: F.title, fontWeight: 800, fontSize: 150, lineHeight: 1, color: C.white}}>
            TERÇA<br /><span style={{color: C.blue}}>FISCAL</span>
          </Pop>
          <Pop at={a + 2.05} style={{position: 'absolute', top: 870, left: 120, right: 120, display: 'flex', justifyContent: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '28px 36px', borderRadius: 28, background: C.card, border: `2px solid ${C.blue}`, boxShadow: '0 0 60px rgba(98,181,229,0.18)'}}>
              <Icon name="Package" size={64} color={C.blue} />
              <div>
                <Mono size={24}>SEMANA QUE VEM</Mono>
                <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 42, lineHeight: 1.15, color: C.white, marginTop: 6, maxWidth: 600}}>{EP.nextTopic}</div>
              </div>
            </div>
          </Pop>
          <Pop at={a + 3.6} style={{position: 'absolute', top: 1150, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14, alignItems: 'center'}}>
            <Icon name="ListVideo" size={38} color={C.gray} />
            <span style={{fontFamily: F.text, fontWeight: 600, fontSize: 32, color: C.gray}}>Toda a série na playlist <span style={{color: C.white}}>Terça Fiscal</span></span>
          </Pop>
        </div>
      )}
      {t >= logoAt - 0.05 && (
        <>
          <div style={{position: 'absolute', top: 430, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
            <div style={{position: 'relative', width: 140 * SIZE / 152, height: SIZE, filter: `drop-shadow(0 0 ${50 * glow}px rgba(98,181,229,${0.55 * glow}))`}}>
              {pieces.map((p, i) => {
                const [dx, dy] = dirs[i];
                const qx = i % 2, qy = Math.floor(i / 2);
                return (
                  <div key={i} style={{position: 'absolute', left: qx * 70 * SIZE / 152, top: qy * 76 * SIZE / 152, opacity: clamp01(p * 1.5), transform: `translate(${(1 - p) * dx * 160}px, ${(1 - p) * dy * 160}px) rotate(${(1 - p) * dx * 25}deg)`}}>
                    <LogoIconPiece size={SIZE} qx={qx} qy={qy} />
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{position: 'absolute', top: 770, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: wm}}>
            <LogoWordmark height={210} reveal={0.15 + 0.85 * wm} />
          </div>
          <Pop at={byeAt} style={{position: 'absolute', top: 1010, left: 0, right: 0, textAlign: 'center', fontFamily: F.title, fontWeight: 800, fontSize: 92, color: C.white}}>
            Até <span style={{color: C.blue}}>terça!</span>
          </Pop>
        </>
      )}
    </>
  );
};
