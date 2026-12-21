// Base visual da série Terça Fiscal (não muda de episódio para episódio).
import React from 'react';
import {
  AbsoluteFill, Img, continueRender, delayRender, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import * as L from 'lucide-static';
import {EP, newToOld, oldToNew} from './episode';

export const C = {
  bg: '#11111f', blue: '#62b5e5', white: '#ffffff', card: '#171a2e',
  green: '#3ecf8e', orange: '#ff8a3d', gray: '#8b90a8', line: '#2a3050',
};
export const F = {
  title: 'Poppins, sans-serif', text: 'Inter, sans-serif', mono: '"JetBrains Mono", monospace',
};

// ---------- fontes locais (woff2 do @fontsource) ----------
const FONT_FILES: [string, string, string][] = [
  ['Poppins', 'poppins-latin-700-normal.woff2', '700'],
  ['Poppins', 'poppins-latin-800-normal.woff2', '800'],
  ['Inter', 'inter-latin-400-normal.woff2', '400'],
  ['Inter', 'inter-latin-600-normal.woff2', '600'],
  ['Inter', 'inter-latin-700-normal.woff2', '700'],
  ['JetBrains Mono', 'jetbrains-mono-latin-500-normal.woff2', '500'],
  ['JetBrains Mono', 'jetbrains-mono-latin-700-normal.woff2', '700'],
];
let fontsReady: Promise<void> | null = null;
export const useFonts = () => {
  const [handle] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    if (!fontsReady) {
      fontsReady = Promise.all(
        FONT_FILES.map(([fam, file, w]) => {
          const ff = new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight: w});
          return ff.load().then((f) => {(document.fonts as any).add(f);});
        }),
      ).then(() => undefined);
    }
    fontsReady.then(() => continueRender(handle));
  }, [handle]);
};

// ---------- tempo ----------
// t = segundos da narração (o áudio entra deslocado EP.offset)
export const useRealT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps - EP.offset;
};
// tempo no relógio da gravação original (as cenas usam este)
export const useT = () => newToOld(useRealT());
export const useSpring = (start: number, damping = 14, mass = 0.7) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sf = Math.round((oldToNew(start) + EP.offset) * fps);
  return spring({frame: f - sf, fps, config: {damping, mass, stiffness: 120}});
};
export const fade = (t: number, a: number, b: number, d = 0.35) =>
  interpolate(t, [a - 0.01, a + d, b - d, b], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Entrada em mola: sobe 40px e escala de 0.92
export const Pop: React.FC<{at: number; out?: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number; dx?: number}> = ({at, out, children, style, dy = 40, dx = 0}) => {
  const t = useT();
  const s = useSpring(at);
  const o = out !== undefined ? interpolate(t, [out - 0.3, out], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  if (t < at - 0.05) return null;
  if (out !== undefined && t > out) return null;
  return (
    <div style={{...style, opacity: clamp01(s * 1.4) * o, transform: `translate(${(1 - s) * dx}px, ${(1 - s) * dy}px) scale(${0.92 + 0.08 * s})`}}>
      {children}
    </div>
  );
};

// ---------- ícones Lucide ----------
export const Icon: React.FC<{name: keyof typeof L; size?: number; color?: string; stroke?: number; style?: React.CSSProperties}> = ({name, size = 40, color = C.blue, stroke = 2, style}) => {
  const svg = String((L as any)[name])
    .replace(/width="24"/, 'width="100%"').replace(/height="24"/, 'height="100%"')
    .replace(/stroke-width="2"/, `stroke-width="${stroke}"`);
  return <span style={{display: 'inline-block', width: size, height: size, color, flexShrink: 0, lineHeight: 0, ...style}} dangerouslySetInnerHTML={{__html: svg}} />;
};

// ---------- fundo ----------
export const Background: React.FC<{w: number; h: number}> = ({w, h}) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 90) * 40;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse ${w * 0.9}px ${h * 0.45}px at ${w / 2 + drift}px ${h * 0.05}px, rgba(70,120,190,0.35), rgba(17,17,31,0) 70%)`}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(98,181,229,0.16) 1.6px, transparent 1.8px)', backgroundSize: '44px 44px', backgroundPosition: `${drift / 4}px ${f * 0.15}px`, maskImage: 'radial-gradient(ellipse at 50% 35%, black 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 35%, black 20%, transparent 75%)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse ${w * 0.7}px ${h * 0.3}px at ${w * 0.85}px ${h * 0.95}px, rgba(98,181,229,0.10), transparent 70%)`}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,0.55)'}} />
    </AbsoluteFill>
  );
};

// ---------- logo oficial (recortes do PNG, nunca redesenhado) ----------
// logo-dfsystem-branco.png = 543x152; ícone em x 0..140, wordmark em x 150..543
export const LogoIcon: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => {
  const k = size / 152;
  return (
    <div style={{width: 140 * k, height: size, overflow: 'hidden', position: 'relative', ...style}}>
      <Img src={staticFile('logo-dfsystem-branco.png')} style={{position: 'absolute', left: 0, top: 0, width: 543 * k, height: size}} />
    </div>
  );
};
// peça do ícone (quadrante qx,qy de 0..1)
export const LogoIconPiece: React.FC<{size: number; qx: number; qy: number}> = ({size, qx, qy}) => {
  const k = size / 152;
  const w = 70 * k, h = 76 * k;
  return (
    <div style={{width: w, height: h, overflow: 'hidden', position: 'relative'}}>
      <Img src={staticFile('logo-dfsystem-branco.png')} style={{position: 'absolute', left: -qx * w, top: -qy * h, width: 543 * k, height: size}} />
    </div>
  );
};
export const LogoWordmark: React.FC<{height: number; reveal?: number}> = ({height, reveal = 1}) => {
  const k = height / 152;
  return (
    <div style={{width: 393 * k * reveal, height, overflow: 'hidden', position: 'relative'}}>
      <Img src={staticFile('logo-dfsystem-branco.png')} style={{position: 'absolute', left: -150 * k, top: 0, width: 543 * k, height}} />
    </div>
  );
};

// ---------- topo fixo ----------
export const TopPill: React.FC<{scale?: number}> = ({scale = 1}) => {
  const s = useSpring(-EP.offset + 0.05);
  return (
    <div style={{position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: s, transform: `translateY(${(1 - s) * -30}px) scale(${scale})`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 32px 14px 18px', borderRadius: 60, background: 'rgba(23,26,46,0.85)', border: `2px solid ${C.line}`}}>
        <LogoIcon size={58} />
        <span style={{fontFamily: F.title, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: C.white}}>TERÇA <span style={{color: C.blue}}>FISCAL</span></span>
        <span style={{fontFamily: F.text, fontWeight: 600, fontSize: 28, color: C.gray, marginLeft: 8}}>EP. {EP.number}</span>
      </div>
    </div>
  );
};

// placar de etapas sob o topo
export const Tracker: React.FC<{steps: {label: string; at: number}[]; from: number; to: number}> = ({steps, from, to}) => {
  const t = useT();
  if (t < from - 0.1 || t > to) return null;
  const o = fade(t, from, to, 0.3);
  return (
    <div style={{position: 'absolute', top: 312, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14, opacity: o}}>
      {steps.map((st, i) => {
        const active = t >= st.at && (i === steps.length - 1 || t < steps[i + 1].at);
        const done = i < steps.length - 1 && t >= steps[i + 1].at;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 20px', borderRadius: 40, fontFamily: F.text, fontWeight: 700, fontSize: 24, letterSpacing: 2,
            background: active ? C.blue : 'rgba(23,26,46,0.9)', color: active ? C.bg : done ? C.white : C.gray,
            border: `2px solid ${active ? C.blue : done ? 'rgba(98,181,229,0.6)' : C.line}`}}>
            {done && <Icon name="CircleCheck" size={24} color={C.blue} />}
            {active && <span style={{fontFamily: F.mono}}>{i + 1}</span>}
            {st.label}
          </div>
        );
      })}
    </div>
  );
};

// ---------- legendas palavra a palavra ----------
type W = {w: string; s: number; e: number};
const buildGroups = (words: W[]) => {
  const groups: W[][] = [];
  let cur: W[] = [];
  for (const w of words) {
    const len = cur.map((x) => x.w).join(' ').length + w.w.length;
    if (cur.length && (cur.length >= 3 || len > 19)) {groups.push(cur); cur = [];}
    cur.push(w);
    if (/[.,!?:;]$/.test(w.w)) {groups.push(cur); cur = [];}
  }
  if (cur.length) groups.push(cur);
  return groups;
};
export const Captions: React.FC<{words: W[]; y: number}> = ({words, y}) => {
  const t = useRealT();
  const groups = React.useMemo(() => buildGroups(words), [words]);
  const gi = groups.findIndex((g, i) => {
    const next = groups[i + 1];
    return t >= g[0].s - 0.12 && (!next || t < next[0].s - 0.12);
  });
  if (gi < 0) return null;
  const g = groups[gi];
  if (t > g[g.length - 1].e + 0.9) return null;
  const s = interpolate(t, [g[0].s - 0.12, g[0].s + 0.08], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: y, left: 60, right: 60, display: 'flex', justifyContent: 'center'}}>
      <div style={{padding: '14px 34px 18px', borderRadius: 26, background: 'rgba(10,10,22,0.78)', transform: `scale(${0.94 + 0.06 * s})`, opacity: s, textAlign: 'center'}}>
        {g.map((w, i) => {
          const spoken = t >= w.s;
          const current = spoken && (i === g.length - 1 ? t <= w.e + 0.9 : t < g[i + 1].s);
          return (
            <span key={i} style={{fontFamily: F.title, fontWeight: 800, fontSize: 66, color: current ? C.blue : spoken ? C.white : 'rgba(255,255,255,0.38)'}}>
              {w.w}{i < g.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- peças reutilizáveis ----------
export const Title: React.FC<{a: React.ReactNode; b?: React.ReactNode; bColor?: string; y: number; size?: number}> = ({a, b, bColor = C.blue, y, size = 76}) => (
  <div style={{position: 'absolute', top: y, left: 50, right: 50, textAlign: 'center', fontFamily: F.title, fontWeight: 800, fontSize: size, lineHeight: 1.08, color: C.white}}>
    <div>{a}</div>
    {b && <div style={{color: bColor}}>{b}</div>}
  </div>
);
export const Chip: React.FC<{children: React.ReactNode; color?: string; fill?: boolean; size?: number; style?: React.CSSProperties}> = ({children, color = C.blue, fill = false, size = 30, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: `${size * 0.35}px ${size * 0.8}px`, borderRadius: 60, border: `2.5px solid ${color}`, background: fill ? color : 'rgba(23,26,46,0.92)', color: fill ? C.bg : color, fontFamily: F.title, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap', ...style}}>
    {children}
  </div>
);
export const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties; border?: string}> = ({children, style, border = C.line}) => (
  <div style={{background: C.card, border: `2px solid ${border}`, borderRadius: 28, boxShadow: '0 24px 60px rgba(0,0,0,0.45)', ...style}}>{children}</div>
);
export const Mono: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties}> = ({children, color = C.blue, size = 24, style}) => (
  <span style={{fontFamily: F.mono, fontWeight: 700, fontSize: size, letterSpacing: 4, color, ...style}}>{children}</span>
);

// ---------- painel 16:9 ----------
export const Panel16: React.FC<{hideFrom: number}> = ({hideFrom}) => {
  const t = useT();
  const rt = useRealT();
  const s = useSpring(-EP.offset + 0.1);
  const out = interpolate(t, [hideFrom, hideFrom + 0.6], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const prog = clamp01(rt / EP.voEnd);
  return (
    <div style={{position: 'absolute', left: 110, top: 0, bottom: 0, width: 720, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: s * out, transform: `translateX(${(1 - s) * -60 - (1 - out) * 80}px)`}}>
      <LogoIcon size={96} />
      <div style={{marginTop: 36}}><Mono size={26} style={{letterSpacing: 6}}>SÉRIE SEMANAL · EP {EP.number}</Mono></div>
      <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 132, lineHeight: 0.98, color: C.white, marginTop: 14}}>TERÇA<br /><span style={{color: C.blue}}>FISCAL</span></div>
      <div style={{marginTop: 34, alignSelf: 'flex-start', padding: '16px 28px', borderRadius: 18, border: `2px solid ${C.line}`, background: 'rgba(23,26,46,0.9)', fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white}}>{EP.panelTheme}</div>
      <div style={{marginTop: 48, width: 520, height: 6, borderRadius: 6, background: C.line}}>
        <div style={{width: `${prog * 100}%`, height: '100%', borderRadius: 6, background: C.blue}} />
      </div>
      <div style={{marginTop: 18, fontFamily: F.text, fontSize: 24, color: C.gray}}>Toda terça, às 8h · DFsystem</div>
      <div style={{marginTop: 10, fontFamily: F.text, fontSize: 20, color: 'rgba(139,144,168,0.75)'}}>Não substitui a orientação do contador.</div>
    </div>
  );
};

export const Disclaimer: React.FC<{y: number}> = ({y}) => (
  <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', fontFamily: F.text, fontSize: 24, color: 'rgba(139,144,168,0.8)'}}>Não substitui a orientação do contador.</div>
);
