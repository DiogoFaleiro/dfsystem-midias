// Cenas do EP. 07: crédito presumido de CBS sobre o estoque. Coordenadas no quadro 1080x1920.
// Tempos em segundos da narração (ver words-ep07.json). Área útil: y 400 a 1200 (legenda em 1240).
import React from 'react';
import {interpolate} from 'remotion';
import {C, Card, Chip, F, Icon, Mono, Pop, Title, Tracker, clamp01, useSpring, useT} from './brand';
import {Outro} from './Outro';

const Scene: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const t = useT();
  if (t < from - 0.05 || t > to) return null;
  const o = interpolate(t, [to - 0.3, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', inset: 0, opacity: o}}>{children}</div>;
};
const Center: React.FC<{y: number; children: React.ReactNode; gap?: number}> = ({y, children, gap = 22}) => (
  <div style={{position: 'absolute', top: y, left: 40, right: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap}}>{children}</div>
);
const Bar: React.FC<{w: number; c?: string}> = ({w, c = 'rgba(255,255,255,0.14)'}) => <div style={{width: w, height: 16, borderRadius: 8, background: c}} />;

const Stamp: React.FC<{at: number; text: string; color?: string; style?: React.CSSProperties}> = ({at, text, color = C.orange, style}) => {
  const t = useT();
  const s = useSpring(at, 10, 0.6);
  if (t < at - 0.05) return null;
  return (
    <div style={{position: 'absolute', ...style, opacity: clamp01(s * 2), transform: `rotate(-7deg) scale(${2.2 - 1.2 * s})`}}>
      <div style={{padding: '14px 28px', border: `5px solid ${color}`, borderRadius: 16, fontFamily: F.mono, fontWeight: 700, fontSize: 40, letterSpacing: 4, color, background: 'rgba(17,17,31,0.88)', whiteSpace: 'nowrap'}}>{text}</div>
    </div>
  );
};

// prateleira estilizada: caixas que viram moedas
const Shelf: React.FC<{coinAt: number}> = ({coinAt}) => {
  const t = useT();
  const k = clamp01((t - coinAt) / 0.9);
  return (
    <div style={{position: 'relative', width: 720, height: 330}}>
      {[0, 1].map((row) => (
        <div key={row} style={{position: 'absolute', left: 0, right: 0, top: 140 + row * 160, height: 14, borderRadius: 7, background: C.line}} />
      ))}
      {[0, 1, 2, 3, 0, 1, 2, 3].map((c, i) => {
        const row = i < 4 ? 0 : 1;
        const d = clamp01(k * 1.6 - i * 0.08);
        return (
          <div key={i} style={{position: 'absolute', left: 40 + c * 170, top: 30 + row * 160, width: 120, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{position: 'absolute', opacity: 1 - d, transform: `scale(${1 - 0.4 * d})`}}><Icon name="Package" size={96} color={C.gray} /></div>
            <div style={{position: 'absolute', opacity: d, transform: `scale(${0.5 + 0.5 * d}) translateY(${(1 - d) * 20}px)`}}><Icon name="Coins" size={92} color={C.green} /></div>
          </div>
        );
      })}
    </div>
  );
};

const CheckCard: React.FC<{at: number; y: number; icon: any; text: React.ReactNode; color?: string}> = ({at, y, icon, text, color = C.green}) => (
  <Pop at={at} dx={-50} dy={0} style={{position: 'absolute', top: y, left: 80, right: 80}}>
    <Card style={{padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 24}} border={color === C.orange ? C.orange : undefined}>
      <div style={{width: 66, height: 66, flex: 'none', borderRadius: 18, background: color === C.orange ? 'rgba(255,138,61,0.15)' : 'rgba(62,207,142,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={icon} size={40} color={color} /></div>
      <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white, lineHeight: 1.18}}>{text}</div>
    </Card>
  </Pop>
);

const Count: React.FC<{from: number; to: number; value: number}> = ({from, to, value}) => {
  const t = useT();
  const p = clamp01((t - from) / (to - from));
  const e = 1 - Math.pow(1 - p, 3);
  return <>{Math.round(value * e).toLocaleString('pt-BR')}</>;
};

const Blocks: React.FC<{from: number; to: number}> = ({from, to}) => {
  const t = useT();
  return (
    <div style={{display: 'flex', gap: 10}}>
      {Array.from({length: 12}).map((_, i) => {
        const on = t >= from + ((to - from) * i) / 12;
        return (
          <div key={i} style={{width: 58, height: 76, borderRadius: 12, background: on ? C.green : 'rgba(23,26,46,0.9)', border: `2px solid ${on ? C.green : C.line}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6, boxShadow: on ? '0 0 18px rgba(62,207,142,0.35)' : 'none'}}>
            <span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 18, color: on ? C.bg : C.gray}}>{i + 1}</span>
          </div>
        );
      })}
    </div>
  );
};

export const Vertical: React.FC = () => {
  const t = useT();
  return (
    <>
      <Tracker from={19.2} to={60.16} steps={[{label: 'QUEM TEM', at: 19.2}, {label: 'QUANTO VALE', at: 37.76}, {label: 'COMO USA', at: 49.08}]} />

      {/* 1 · gancho */}
      <Scene from={-0.4} to={8.3}>
        <Pop at={0.0}><Title y={420} a="Mercadoria parada" b="vira crédito?" size={70} /></Pop>
        <Pop at={2.64} style={{position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Shelf coinAt={3.2} /></Pop>
        <Stamp at={4.96} text="QUINTA · 31/12" style={{top: 1030, left: 250}} />
      </Scene>

      {/* 2 · contexto */}
      <Scene from={8.3} to={19.2}>
        <Pop at={8.4} out={14.6} style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
          <Card style={{padding: '26px 34px', display: 'flex', alignItems: 'center', gap: 22}} border={C.blue}>
            <Icon name="History" size={56} />
            <div>
              <Mono size={22}>LEMBRA? · EP. 06</Mono>
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 40, color: C.white, marginTop: 4}}>CBS começa em <span style={{color: C.blue}}>01/03/2027</span></div>
            </div>
          </Card>
        </Pop>
        <Pop at={10.5} out={14.6} style={{position: 'absolute', top: 760, left: 0, right: 0, textAlign: 'center'}}>
          <span style={{fontFamily: F.text, fontWeight: 600, fontSize: 34, color: C.gray}}>CBS = o imposto federal novo</span>
        </Pop>
        <Pop at={14.8}><Title y={470} a="A lei prevê" b="um crédito" bColor={C.green} size={84} /></Pop>
        <Pop at={16.3}>
          <Center y={760} gap={30}>
            <div style={{width: 150, height: 150, borderRadius: 40, background: C.card, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="Boxes" size={84} color={C.white} /></div>
            <Icon name="ArrowRight" size={64} color={C.white} />
            <div style={{width: 150, height: 150, borderRadius: 40, background: C.card, border: `3px solid ${C.green}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(62,207,142,0.3)'}}><Icon name="HandCoins" size={84} color={C.green} /></div>
          </Center>
        </Pop>
        <Pop at={17.5}><Center y={950}><Mono size={26}>ESTOQUE NA ENTRADA DA CBS</Mono></Center></Pop>
      </Scene>

      {/* 3 · ponto 1: quem tem direito */}
      <Scene from={19.2} to={37.76}>
        <Pop at={19.3}><Title y={430} a="Quem tem" b="direito?" size={80} /></Pop>
        <Pop at={21.36} dx={-50} dy={0} style={{position: 'absolute', top: 620, left: 80, right: 80}}>
          <Card style={{padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 22}}>
            <Icon name="Building2" size={52} color={C.green} />
            <div>
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 36, color: C.white}}>Lucro Presumido</div>
              <div style={{fontFamily: F.text, fontWeight: 600, fontSize: 26, color: C.gray, marginTop: 4}}>hoje paga PIS e Cofins sem descontar as compras</div>
            </div>
            <div style={{marginLeft: 'auto'}}><Icon name="CircleCheck" size={48} color={C.green} /></div>
          </Card>
        </Pop>
        <Pop at={27.12} dx={-50} dy={0} style={{position: 'absolute', top: 790, left: 80, right: 80}}>
          <Card style={{padding: '22px 28px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <Icon name="Factory" size={52} color={C.green} />
              <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white, lineHeight: 1.15}}>Revenda com imposto pago na indústria</div>
              <div style={{marginLeft: 'auto'}}><Icon name="CircleCheck" size={48} color={C.green} /></div>
            </div>
            <div style={{display: 'flex', gap: 16, marginTop: 18, marginLeft: 74}}>
              <Pop at={31.2}><Chip color={C.green} size={26}><Icon name="Pill" size={28} color={C.green} />remédio</Chip></Pop>
              <Pop at={31.96}><Chip color={C.green} size={26}><Icon name="Wine" size={28} color={C.green} />bebida</Chip></Pop>
              <Pop at={32.56}><Chip color={C.green} size={26}><Icon name="Wrench" size={28} color={C.green} />autopeça</Chip></Pop>
            </div>
          </Card>
        </Pop>
        <Pop at={33.68} dx={-50} dy={0} style={{position: 'absolute', top: 1020, left: 80, right: 80}}>
          <Card style={{padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 22}} border={C.orange}>
            <Icon name="Receipt" size={50} color={C.orange} />
            <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 32, color: C.white}}>Tudo no boleto do Simples</div>
            <div style={{marginLeft: 'auto'}}><Chip color={C.orange} size={26}>fica de fora</Chip></div>
          </Card>
        </Pop>
      </Scene>

      {/* 4 · ponto 2: quanto vale */}
      <Scene from={37.76} to={49.08}>
        <Pop at={37.86}><Title y={430} a="Quanto" b="vale?" size={80} /></Pop>
        <Pop at={40.08} style={{position: 'absolute', top: 640, left: 0, right: 0, textAlign: 'center'}}>
          <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 190, lineHeight: 1, color: C.green, textShadow: '0 0 60px rgba(62,207,142,0.3)'}}>9,25%</div>
          <div style={{marginTop: 6}}><Mono size={28}>DO CUSTO DE COMPRA</Mono></div>
        </Pop>
        <Pop at={44.24} style={{position: 'absolute', top: 905, left: 110, right: 110}}>
          <Card style={{padding: '24px 32px'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.text, fontWeight: 600, fontSize: 30, color: C.gray}}><Icon name="Boxes" size={38} color={C.gray} />Estoque</span>
              <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 40, color: C.white}}>R$ 100.000</span>
            </div>
            <div style={{height: 2, background: C.line, margin: '18px 0'}} />
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: F.text, fontWeight: 600, fontSize: 30, color: C.gray}}><Icon name="Calculator" size={38} color={C.gray} />Crédito</span>
              <span style={{fontFamily: F.title, fontWeight: 800, fontSize: 52, color: C.green, opacity: t >= 46.0 ? 1 : 0.25}}>R$ <Count from={46.08} to={47.9} value={9250} /></span>
            </div>
          </Card>
        </Pop>
        <Pop at={45.2}><Center y={1140}><Mono size={20} color={C.gray}>REGRA SIMPLIFICADA · SÓ BENS ELEGÍVEIS · LC 214/2025, ART. 381</Mono></Center></Pop>
      </Scene>

      {/* 5 · ponto 3: como usa */}
      <Scene from={49.08} to={60.16}>
        <Pop at={49.18}><Title y={430} a="Como" b="usa?" size={80} /></Pop>
        <Pop at={51.28}>
          <Center y={655}>
            <div style={{position: 'relative'}}>
              <Icon name="Banknote" size={64} color={C.gray} />
              <div style={{position: 'absolute', inset: 0}}><Icon name="Ban" size={64} color={C.orange} /></div>
            </div>
            <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 40, color: C.white}}>Não volta em <span style={{color: C.orange}}>dinheiro</span></span>
          </Center>
        </Pop>
        <Pop at={53.52}>
          <Center y={770}>
            <Icon name="ArrowDownRight" size={56} color={C.green} />
            <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 40, color: C.white}}>Desconta da <span style={{color: C.green}}>CBS a pagar</span></span>
          </Center>
        </Pop>
        <Pop at={56.24} style={{position: 'absolute', top: 880, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <Blocks from={56.3} to={57.9} />
          <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white}}>R$ 9.250 ÷ 12 ≈ <span style={{color: C.green}}>R$ 770 a menos por mês</span></span>
        </Pop>
        <Stamp at={58.12} text="LANÇAR ATÉ JUN/2027" style={{top: 1095, left: 200}} color={C.blue} />
      </Scene>

      {/* 6 · o que fazer agora */}
      <Scene from={60.16} to={76.24}>
        <Pop at={60.26}><Title y={420} a="O que fazer" b="agora?" size={78} /></Pop>
        <CheckCard at={61.52} y={600} icon="CalendarClock" text={<>Conte o estoque em <span style={{color: C.blue}}>31/12</span></>} />
        <CheckCard at={64.0} y={745} icon="ClipboardList" text="Item por item: quantidade e custo" />
        <CheckCard at={67.36} y={890} icon="Ban" color={C.orange} text={<>Só o valor total <span style={{color: C.orange}}>não serve</span></>} />
        <CheckCard at={69.36} y={1035} icon="FileText" text="Guarde as notas de jan e fev" />
        <Pop at={70.4} style={{position: 'absolute', top: 1170, left: 0, right: 0, textAlign: 'center'}}><Mono size={20} color={C.orange}>COM O ADIAMENTO, A DATA AINDA ESTÁ EM DISCUSSÃO</Mono></Pop>
      </Scene>

      {/* 7 · CTA: relatório de inventário */}
      <Scene from={76.24} to={80.96}>
        <Pop at={76.34}><Title y={430} a="No sistema" b="DFsystem" size={78} /></Pop>
        <Pop at={77.76} style={{position: 'absolute', top: 640, left: 110, right: 110}}>
          <Card style={{padding: '26px 30px'}} border={C.blue}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <Icon name="FileSpreadsheet" size={46} />
              <span style={{fontFamily: F.title, fontWeight: 700, fontSize: 34, color: C.white}}>Relatório de inventário</span>
            </div>
            <div style={{display: 'flex', gap: 18, marginTop: 22}}>
              {['ITEM', 'QTD.', 'CUSTO'].map((h, i) => <div key={h} style={{width: i === 0 ? 300 : 170}}><Mono size={20} color={C.gray}>{h}</Mono></div>)}
            </div>
            {[0, 1, 2, 3].map((r) => {
              const on = t >= 78.4 + r * 0.25;
              return (
                <div key={r} style={{display: 'flex', gap: 18, marginTop: 16, opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 10}px)`}}>
                  <div style={{width: 300}}><Bar w={220 - r * 30} /></div>
                  <div style={{width: 170}}><Bar w={70} /></div>
                  <div style={{width: 170}}><Bar w={110} c="rgba(98,181,229,0.5)" /></div>
                </div>
              );
            })}
          </Card>
        </Pop>
        <Pop at={79.76}><Center y={1030}><Chip color={C.green} size={32}><Icon name="UserRoundCheck" size={36} color={C.green} />pronto para o seu contador</Chip></Center></Pop>
      </Scene>

      {/* 8 · resumo */}
      <Scene from={80.96} to={94.32}>
        <Pop at={81.06}><Title y={420} a="Resumindo" size={80} /></Pop>
        {[
          ['ClipboardList', 'CONTE O ESTOQUE', '31/12', 'item por item: quantidade e custo', C.blue, 82.04],
          ['Percent', 'VALOR DO CRÉDITO', '9,25%', 'sobre o custo das mercadorias', C.green, 85.92],
          ['CalendarRange', 'COMO USA', '12× na CBS', 'desconto mensal, não volta em dinheiro', C.blue, 90.32],
        ].map(([ic, tag, big, sub, c, at], i) => (
          <Pop key={i} at={at as number} dx={-50} dy={0} style={{position: 'absolute', top: 580 + i * 200, left: 80, right: 80}}>
            <Card style={{padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{width: 76, height: 76, flex: 'none', borderRadius: 20, background: C.bg, border: `2px solid ${c as string}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name={ic as any} size={44} color={c as string} /></div>
              <div>
                <Mono size={20} color={c as string}>{`${i + 1} · ${tag}`}</Mono>
                <div style={{fontFamily: F.title, fontWeight: 800, fontSize: 48, color: C.white, lineHeight: 1.1, marginTop: 4}}>{big as string}</div>
                <div style={{fontFamily: F.text, fontWeight: 600, fontSize: 26, color: C.gray, marginTop: 2}}>{sub as string}</div>
              </div>
            </Card>
          </Pop>
        ))}
      </Scene>

      {/* 9 · encerramento */}
      <Outro logoAt={100.24} byeAt={102.24} />
    </>
  );
};
