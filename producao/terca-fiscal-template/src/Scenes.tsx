// Cenas do EP. 06: apuração assistida da CBS. Coordenadas no quadro 1080x1920.
// Tempos em segundos da narração (ver words-ep06.json).
import React from 'react';
import {Img, interpolate, staticFile} from 'remotion';
import {C, Card, Chip, F, Icon, Mono, Pop, Title, Tracker, clamp01, fade, useSpring, useT} from './brand';
import {Outro} from './Outro';

const T7 = {test: 63.4, march: 62.3, note: 65.0};
const Scene: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const t = useT();
  if (t < from - 0.05 || t > to) return null;
  const o = interpolate(t, [to - 0.3, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>{children}</div>;
};
const Row: React.FC<{children: React.ReactNode; y: number; gap?: number}> = ({children, y, gap = 24}) => (
  <div style={{position: 'absolute', top: y, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap}}>{children}</div>
);
const Bar: React.FC<{w: number; c?: string}> = ({w, c = 'rgba(255,255,255,0.14)'}) => <div style={{width: w, height: 16, borderRadius: 8, background: c}} />;

// guia/apuração estilizada (sem números inventados)
const ApuracaoCard: React.FC<{w?: number; title?: string}> = ({w = 560, title = 'Apuração da CBS · mês'}) => (
  <Card style={{width: w, padding: '30px 34px'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <Icon name="Landmark" size={40} />
      <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 32, color: C.white}}>{title}</span>
    </div>
    {[['Débitos', C.orange, 220], ['Créditos', C.green, 170], ['Saldo a pagar', C.blue, 250]].map(([l, c, bw], i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24}}>
        <span style={{fontFamily: F.text, fontWeight: 600, fontSize: 28, color: C.gray}}>{l as string}</span>
        <Bar w={bw as number} c={c as string} />
      </div>
    ))}
  </Card>
);

const Stamp: React.FC<{at: number; text: string; color?: string; style?: React.CSSProperties}> = ({at, text, color = C.orange, style}) => {
  const t = useT();
  const s = useSpring(at, 10, 0.6);
  if (t < at - 0.05) return null;
  return (
    <div style={{position: 'absolute', ...style, opacity: clamp01(s * 2), transform: `rotate(-9deg) scale(${2.2 - 1.2 * s})`}}>
      <div style={{padding: '14px 28px', border: `5px solid ${color}`, borderRadius: 16, fontFamily: F.mono, fontWeight: 700, fontSize: 38, letterSpacing: 4, color, background: 'rgba(17,17,31,0.88)'}}>{text}</div>
    </div>
  );
};

const NotaStack: React.FC<{icon: any; label: string; color: string}> = ({icon, label, color}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 300}}>
    <div style={{position: 'relative', width: 190, height: 220}}>
      {[2, 1, 0].map((k) => (
        <div key={k} style={{position: 'absolute', left: k * 16, top: k * -14, width: 160, height: 200, borderRadius: 18, background: k === 0 ? '#f4f6fb' : k === 1 ? '#cfd6e6' : '#9aa4bd', boxShadow: '0 12px 30px rgba(0,0,0,0.4)', padding: 18}}>
          {k === 0 && (
            <>
              <Icon name={icon} size={44} color={color} />
              <div style={{marginTop: 18}}><Bar w={110} c="#c7cede" /></div>
              <div style={{marginTop: 12}}><Bar w={80} c="#c7cede" /></div>
              <div style={{marginTop: 12}}><Bar w={96} c={color} /></div>
            </>
          )}
        </div>
      ))}
    </div>
    <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 32, color: C.white, textAlign: 'center', lineHeight: 1.15}}>{label}</div>
  </div>
);

const Progress: React.FC<{from: number; to: number; w: number}> = ({from, to, w}) => {
  const t = useT();
  const p = clamp01((t - from) / (to - from));
  return (
    <div style={{width: w, height: 18, borderRadius: 10, background: C.line, overflow: 'hidden'}}>
      <div style={{width: `${p * 100}%`, height: '100%', background: `linear-gradient(90deg, ${C.blue}, ${C.orange})`}} />
    </div>
  );
};

export const Vertical: React.FC = () => {
  const t = useT();
  return (
    <>
      <Tracker from={16.4} to={51.7} steps={[{label: 'NOTAS', at: 16.4}, {label: 'CONFERIR', at: 30.3}, {label: 'NOTA CERTA', at: 42.5}]} />

      {/* 1 · gancho */}
      <Scene from={-0.4} to={6.2}>
        <Pop at={0.0}><Title y={420} a="Não conferiu o imposto?" b="A Receita dá como certo" bColor={C.orange} size={66} /></Pop>
        <Pop at={0.8} style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><ApuracaoCard /></Pop>
        <Stamp at={3.3} text="PRESUMIDO CORRETO" style={{top: 820, left: 300}} />
        <Pop at={5.1} style={{position: 'absolute', top: 1050, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Icon name="CircleHelp" size={96} color={C.blue} style={{transform: `scale(${1 + 0.06 * Math.sin(t * 8)})`}} />
        </Pop>
      </Scene>

      {/* 2 · contexto */}
      <Scene from={6.2} to={16.4}>
        <Pop at={6.3} out={9.4} style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Card style={{padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 22}} border={C.blue}>
            <Icon name="History" size={56} />
            <div>
              <Mono size={22}>LEMBRA? · EP. 05</Mono>
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 40, color: C.white, marginTop: 4}}>Dentro ou fora do boleto?</div>
            </div>
          </Card>
        </Pop>
        <Pop at={9.5} style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center'}}><Mono size={30} style={{letterSpacing: 8}}>HOJE</Mono></Pop>
        <Pop at={10.6}><Title y={520} a="Apuração assistida" b="da CBS" size={84} /></Pop>
        <Pop at={13.1}>
          <Row y={800} gap={22}>
            <Chip color={C.gray} style={{textDecoration: 'line-through'}}>PIS</Chip>
            <Chip color={C.gray} style={{textDecoration: 'line-through'}}>COFINS</Chip>
            <Icon name="ArrowRight" size={56} color={C.white} />
            <Chip color={C.blue} fill size={40}>CBS</Chip>
          </Row>
        </Pop>
        <Pop at={13.3}><Row y={920}><span style={{fontFamily: F.text, fontWeight: 600, fontSize: 34, color: C.gray}}>o imposto federal novo</span></Row></Pop>
      </Scene>

      {/* 3 · ponto 1: a Receita monta a conta */}
      <Scene from={16.4} to={30.3}>
        <Pop at={17.0}><Title y={420} a="A Receita" b="monta a conta" size={78} /></Pop>
        <Pop at={19.75} dx={-60} dy={0} style={{position: 'absolute', top: 640, left: 70}}><NotaStack icon="FileOutput" label={'Notas que\nvocê emitiu'.replace('\n', ' ')} color={C.orange} /></Pop>
        <Pop at={21.6} dx={60} dy={0} style={{position: 'absolute', top: 640, right: 70}}><NotaStack icon="FileInput" label="Notas dos fornecedores" color={C.green} /></Pop>
        <Pop at={23.4} style={{position: 'absolute', top: 690, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <div style={{width: 150, height: 150, borderRadius: 40, background: C.card, border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 50px rgba(98,181,229,0.35)'}}>
            <Icon name="Calculator" size={80} />
          </div>
        </Pop>
        <Pop at={23.4} style={{position: 'absolute', top: 860, left: 0, right: 0, textAlign: 'center'}}><Mono size={24}>CONTA DO MÊS</Mono></Pop>
        <Pop at={25.7} style={{position: 'absolute', top: 1010, left: 120}}><Chip color={C.orange} size={32}><Icon name="ArrowUpRight" size={34} color={C.orange} />vira DÉBITO</Chip></Pop>
        <Pop at={27.8} style={{position: 'absolute', top: 1010, right: 110}}><Chip color={C.green} size={32}><Icon name="ArrowDownLeft" size={34} color={C.green} />pode virar CRÉDITO</Chip></Pop>
      </Scene>

      {/* 4 · ponto 2: você confere; silêncio = correto */}
      <Scene from={30.3} to={42.5}>
        <Pop at={30.5}><Title y={420} a="Você confere" b="e ajusta" size={78} /></Pop>
        <Pop at={32.9} style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 24}}>
          <Chip color={C.green} size={36}><Icon name="UserCheck" size={40} color={C.green} />Conferir</Chip>
          <Pop at={35.6}><Chip color={C.blue} size={36}><Icon name="Pencil" size={38} color={C.blue} />Ajustar</Chip></Pop>
        </Pop>
        <Pop at={36.9} style={{position: 'absolute', top: 790, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Card style={{padding: '28px 36px', width: 720}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20}}>
              <Icon name="Hourglass" size={44} color={C.orange} />
              <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white}}>Ninguém respondeu no prazo</span>
            </div>
            <Progress from={37.0} to={38.7} w={648} />
          </Card>
        </Pop>
        <Stamp at={39.25} text="= VALOR CORRETO" style={{top: 1010, left: 230}} />
        <Pop at={41.0} style={{position: 'absolute', top: 1135, left: 0, right: 0, textAlign: 'center'}}><Mono size={22} color={C.gray}>LC 214/2025 · ART. 46</Mono></Pop>
      </Scene>

      {/* 5 · ponto 3: nota errada = imposto errado */}
      <Scene from={42.5} to={51.75}>
        <Pop at={42.7}><Title y={420} a="A conta sai" b="das notas" size={78} /></Pop>
        <Pop at={45.8} style={{position: 'absolute', top: 640, left: 110}}>
          <Card style={{width: 380, padding: '26px 30px'}} border={C.orange}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Icon name="FileWarning" size={42} color={C.orange} /><span style={{fontFamily: F.title, fontWeight: 700, fontSize: 32, color: C.white}}>Nota fiscal</span></div>
            {['CBS', 'IBS'].map((k) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20}}>
                <Mono size={26} color={C.gray}>{k}</Mono>
                <div style={{flex: 1, height: 40, borderRadius: 10, border: `2.5px dashed ${C.orange}`}} />
              </div>
            ))}
          </Card>
        </Pop>
        <Pop at={47.2} dx={-40} dy={0} style={{position: 'absolute', top: 720, left: 520, display: 'flex', alignItems: 'center', gap: 14}}>
          <Icon name="ArrowRight" size={60} color={C.white} />
          <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 46, color: C.orange, lineHeight: 1.05}}>imposto<br />errado</div>
        </Pop>
        <Pop at={48.6} style={{position: 'absolute', top: 960, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22}}>
          <Chip color={C.orange} size={30}><Icon name="User" size={34} color={C.orange} />para você</Chip>
          <Pop at={49.6}><Chip color={C.orange} size={30}><Icon name="TrendingDown" size={34} color={C.orange} />cliente perde crédito</Chip></Pop>
        </Pop>
      </Scene>

      {/* 6 · para quem vale */}
      <Scene from={51.75} to={60.0}>
        <Pop at={51.85}><Title y={440} a="Para quem" b="isso vale?" size={78} /></Pop>
        {[['Lucro Presumido', 52.7], ['Lucro Real', 53.8], ['Simples híbrido', 55.0]].map(([l, at], i) => (
          <Pop key={i} at={at as number} dx={-50} dy={0} style={{position: 'absolute', top: 660 + i * 96, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
            <Chip color={C.green} size={36} style={{width: 470, justifyContent: 'flex-start'}}><Icon name="CircleCheck" size={42} color={C.green} />{l as string}</Chip>
          </Pop>
        ))}
        <Pop at={56.3} style={{position: 'absolute', top: 980, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Card style={{padding: '24px 32px', display: 'flex', alignItems: 'center', gap: 20, width: 640}}>
            <Icon name="Receipt" size={52} color={C.gray} />
            <div>
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 32, color: C.white}}>Simples tradicional</div>
              <div style={{fontFamily: F.text, fontWeight: 600, fontSize: 27, color: C.gray, marginTop: 4}}>continua no boleto do Simples</div>
            </div>
          </Card>
        </Pop>
      </Scene>

      {/* 7 · quando começa */}
      <Scene from={60.0} to={66.6}>
        <Pop at={60.1}><Title y={440} a="Quando" b="começa?" size={78} /></Pop>
        <Pop at={T7.test} style={{position: 'absolute', top: 700, left: 140}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: 280}}>
            <div style={{width: 92, height: 92, borderRadius: 46, border: `4px dashed ${C.gray}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="FlaskConical" size={48} color={C.gray} /></div>
            <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 46, color: C.white}}>JAN–FEV</div>
            <Mono size={22} color={C.gray}>PERÍODO DE TESTE</Mono>
          </div>
        </Pop>
        <DashLine from={T7.test} to={T7.test + 0.8} />
        <Pop at={T7.march} style={{position: 'absolute', top: 700, right: 140}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: 280}}>
            <div style={{width: 92, height: 92, borderRadius: 46, background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(98,181,229,0.5)'}}><Icon name="CalendarClock" size={50} color={C.bg} /></div>
            <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 46, color: C.blue}}>01/03/2027</div>
            <Mono size={22} style={{whiteSpace: 'nowrap'}}>COMEÇA A COBRANÇA</Mono>
          </div>
        </Pop>
        <Pop at={T7.note} style={{position: 'absolute', top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Chip color={C.gray} size={25}><Icon name="Gavel" size={30} color={C.gray} />Decisão do STF de 21/12 · falta o plenário confirmar</Chip>
        </Pop>
      </Scene>

      {/* 8a · o que fazer */}
      <Scene from={66.6} to={74.4}>
        <Pop at={66.7}><Title y={440} a="Em qualquer caso," b="faça isto" size={78} /></Pop>
        {[['Revise o cadastro fiscal dos produtos', 'ListChecks', 68.1], ['Combine com o contador quem confere a apuração todo mês', 'UserCheck', 70.7]].map(([l, ic, at], i) => (
          <Pop key={i} at={at as number} style={{position: 'absolute', top: 680 + i * 190, left: 90, right: 90}}>
            <Card style={{padding: '26px 30px', display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{width: 70, height: 70, borderRadius: 20, background: 'rgba(62,207,142,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={ic as any} size={42} color={C.green} /></div>
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white, lineHeight: 1.2}}>{l as string}</div>
            </Card>
          </Pop>
        ))}
      </Scene>

      {/* 8b · CTA: tela real da ferramenta */}
      <Scene from={74.4} to={81.8}>
        <Pop at={74.5}><Title y={420} a="IBS e CBS" b="de cada produto" size={72} /></Pop>
        <Pop at={75.2} style={{position: 'absolute', top: 600, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14, alignItems: 'center'}}>
          <Icon name="BadgePercent" size={44} color={C.blue} />
          <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 38, color: C.white}}>Ferramenta <span style={{color: C.green}}>Seu produto na Reforma</span></span>
        </Pop>
        <Pop at={77.8} style={{position: 'absolute', top: 700, left: 90, right: 90}}>
          <div style={{position: 'relative', borderRadius: 22, border: `2px solid ${C.line}`, background: '#0e1020', overflow: 'visible', boxShadow: '0 30px 70px rgba(0,0,0,0.5)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 18px'}}>
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{width: 14, height: 14, borderRadius: 7, background: c}} />)}
              <div style={{marginLeft: 10, flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderRadius: 12, background: C.card}}>
                <Icon name="Globe" size={26} color={C.gray} />
                <span style={{fontFamily: F.mono, fontWeight: 500, fontSize: 24, color: C.white}}>dfsystem.com.br/#reforma</span>
              </div>
            </div>
            <Img src={staticFile('tela-reforma.png')} style={{width: '100%', display: 'block', borderRadius: '0 0 20px 20px'}} />
            <div style={{position: 'absolute', top: -26, right: 20, padding: '6px 18px', borderRadius: 8, background: C.green}}><Mono size={24} color={C.bg}>TELA REAL</Mono></div>
          </div>
        </Pop>
        <Pop at={79.6} style={{position: 'absolute', top: 1140, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Chip color={C.blue} size={28}><Icon name="Search" size={30} color={C.blue} />pesquise pelo nome ou NCM</Chip>
        </Pop>
      </Scene>

      {/* 9 · resumo */}
      <Scene from={81.8} to={90.5}>
        <Pop at={81.9}><Title y={430} a="Resumindo" size={80} /></Pop>
        {[['Landmark', 'A Receita monta a conta', 'com as suas notas', C.blue, 82.9], ['Eye', 'Quem não confere,', 'aceita', C.orange, 85.8], ['CircleCheck', 'Nota certa', '= imposto certo', C.green, 87.8]].map(([ic, a, b, c, at], i) => (
          <Pop key={i} at={at as number} style={{position: 'absolute', top: 600 + i * 170, left: 110, right: 110}}>
            <Card style={{padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 24}}>
              <Icon name={ic as any} size={52} color={c as string} />
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 36, color: C.white, lineHeight: 1.15}}>{a as string} <span style={{color: c as string}}>{b as string}</span></div>
            </Card>
          </Pop>
        ))}
      </Scene>

      {/* 10 · encerramento */}
      <Outro logoAt={97.3} byeAt={99.7} />
    </>
  );
};

const DashLine: React.FC<{from: number; to: number}> = ({from, to}) => {
  const t = useT();
  if (t < from) return null;
  const p = clamp01((t - from) / (to - from));
  return (
    <div style={{position: 'absolute', top: 744, left: 390, width: 300 * p, height: 0, borderTop: `5px dashed ${C.orange}`}} />
  );
};
