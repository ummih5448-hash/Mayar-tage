import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Person} from '../components/Person';
import {Room, Chowki, Street, Rickshaw, GateWall} from '../components/Scenery';
import {Bubble, Badge, NoteCard, Icon, IconKind, Vignette, useT, usePop, lerp, fontFamily} from '../components/UI';
import {W, H} from '../data';

const Layer: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);
const PopIcon: React.FC<{t: number; kind: IconKind; from: number; to: number; x: number; y: number; size?: number; cross?: boolean; wob?: boolean}> = ({t, kind, from, to, x, y, size = 220, cross, wob}) => {
  const p = usePop(t, from, to);
  return <Icon kind={kind} x={x} y={y - (1 - p) * 40} size={size} p={p} cross={cross} wobble={wob ? Math.sin(t * 8) * 8 : 0} />;
};
const Num: React.FC<{t: number; from: number; n: string}> = ({t, from, n}) => {
  const p = usePop(t, from);
  return <span style={{display: 'inline-block', width: 64, height: 64, lineHeight: '64px', borderRadius: 32, margin: '0 8px', background: '#ff9f43', border: '3px solid #222', transform: `scale(${p})`}}>{n}</span>;
};
const ease = (u: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);
const BADGE_DX = 195;

// ---------- S1: ঘর, রাকিব ও বাবা ----------
export const S1: React.FC = () => {
  const t = useT(0);
  const q = usePop(t, 6.4, 9.7);
  return (
    <AbsoluteFill>
      <Room />
      <Layer>
        <Person who="baba" x={560} y={930} s={1.55} propB="umbrella" armB={8} expr="neutral" look={t > 6.4 ? 1 : 0} />
        <Person who="rakib" x={1280} y={930} s={1.55} expr="tired" talk={t > 0.22 && t < 1.7} />
      </Layer>
      <Badge t={t} from={0.3} to={3} x={1280 + BADGE_DX} y={430} text="রাকিব" color="#3b82f6" />
      <Badge t={t} from={0.6} to={3} x={560 + BADGE_DX} y={430} text="বাবা" color="#8b5cf6" />
      <Bubble t={t} from={0.2} to={2.4} x={930} y={170} w={640} tail={350} text="কয়েকদিনের জন্যই তো বাবা।" />
      <NoteCard t={t} from={3.26} to={6.3} x={760} y={240} w={460} rot={-4}>
        সকাল থেকে তিনবার
        <div style={{marginTop: 10, fontSize: 40}}><Num t={t} from={3.9} n="১" /><Num t={t} from={4.7} n="২" /><Num t={t} from={5.5} n="৩" /></div>
      </NoteCard>
      <Icon kind="question" x={560} y={250} size={190} p={q} wobble={Math.sin(t * 6) * 8} />
    </AbsoluteFill>
  );
};

// ---------- S2: চৌকিতে ব্যাগ গোছানো ----------
export const S2: React.FC = () => {
  const t = useT(9.6);
  const pack = t > 14 ? 30 + 12 * Math.sin(t * 5) : 12;
  return (
    <AbsoluteFill>
      <Room />
      <Chowki x={820} top={840} w={900} />
      <Layer>
        <Person who="baba" x={620} y={1010} s={1.55} sit armA={pack} armB={20} expr="neutral" />
      </Layer>
      <Icon kind="bag" x={1130} y={735} size={260} />
      <PopIcon t={t} kind="punjabi" from={14.08} to={15.5} x={1130} y={440} />
      <PopIcon t={t} kind="towel" from={15.58} to={16.65} x={1130} y={440} />
      <PopIcon t={t} kind="pills" from={16.7} to={18.0} x={1130} y={440} />
      <PopIcon t={t} kind="umbrella" from={18.06} to={23.7} x={1130} y={430} size={300} wob />
    </AbsoluteFill>
  );
};

// ---------- S3: দরজায় রিনা, বাবার সংলাপ ----------
export const S3: React.FC = () => {
  const t = useT(23.7);
  return (
    <AbsoluteFill>
      <Room door />
      <Layer>
        <Person who="baba" x={520} y={930} s={1.55} propB="umbrella" armB={8} expr="neutral" talk={t > 30.16 && t < 33.2} />
        <Person who="rakib" x={1060} y={930} s={1.55} expr="tired" look={-1} />
        <Person who="rina" x={1670} y={930} s={1.55} expr="sad" look={-1} armB={35 + 10 * Math.sin(t * 6)} />
      </Layer>
      <Badge t={t} from={23.9} to={27} x={1670 - BADGE_DX + 20} y={430} text="রিনা" color="#be185d" />
      <Bubble t={t} from={30.16} to={33.2} x={230} y={125} w={720} tail={290} text="ছাতাটা নিলাম রে। বর্ষা তো আসছে।" />
      <Bubble thought t={t} from={33.32} to={35.04} x={960} y={150} w={200} tail={100} text="…" />
    </AbsoluteFill>
  );
};

// ---------- S4: রিকশায় ----------
export const S4: React.FC = () => {
  const t = useT(35.1);
  const point = t > 44.84;
  return (
    <AbsoluteFill>
      <Street speed={7} />
      <Layer>
        <Rickshaw x={960} y={900} s={1.55} moving>
          <Person who="rakib" x={-85} y={20} s={0.95} expr="tired" look={1} />
          <Person who="baba" x={85} y={20} s={0.95} expr="happy" propA="umbrella" armB={point ? 85 : 6} look={Math.sin(t * 0.9) > 0 ? 1 : -1} />
        </Rickshaw>
      </Layer>
      <PopIcon t={t} kind="school" from={45.2} to={47.7} x={1640} y={310} size={280} wob />
    </AbsoluteFill>
  );
};

// ---------- S5: তুলনা (মোশন গ্রাফিক্স) ----------
const Card: React.FC<{p: number; x: number; label: string; color: string; note: string}> = ({p, x, label, color, note}) => (
  <div style={{position: 'absolute', left: x, top: 110, width: 800, height: 820, borderRadius: 44, background: '#fdfaf3', border: '5px solid #222', transform: `scale(${p})`, boxShadow: '0 16px 0 rgba(0,0,0,.28)', fontFamily}}>
    <div style={{margin: '26px auto 0', width: 330, textAlign: 'center', background: color, color: '#fff', border: '4px solid #222', borderRadius: 40, fontSize: 52, fontWeight: 700, padding: '4px 0'}}>{label}</div>
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 28, textAlign: 'center', fontSize: 44, fontWeight: 700, color: '#222', lineHeight: 1.3}}>{note}</div>
  </div>
);
export const S5: React.FC = () => {
  const t = useT(47.7);
  const pL = usePop(t, 47.7), pR = usePop(t, 52.4), pA = usePop(t, 51.6);
  const shake = t > 52.38 && t < 57.44 ? Math.sin(t * 6) * 9 : 0;
  return (
    <AbsoluteFill style={{background: '#223350'}}>
      <Vignette color="rgba(0,0,0,.55)" />
      <Card p={pL} x={110} label="প্রথম দিন" color="#e5534b" note="বাবার পাঞ্জাবির কোণা ছাড়তে চায়নি" />
      <Card p={pR} x={1010} label="আজ" color="#3b82f6" note="ফোনে চোখ, স্কুলের দিকে তাকায়নি" />
      <div style={{position: 'absolute', left: 900, top: 420, width: 120, textAlign: 'center', fontSize: 120, color: '#ffd23f', fontWeight: 700, transform: `scale(${pA})`, fontFamily}}>→</div>
      <Layer>
        <g opacity={pL}><Person who="kid" x={510} y={800} s={1.05} expr="cry" armB={75} propB="cloth" /></g>
        <g opacity={pR}><Person who="rakib" x={1410} y={800} s={1.3} expr="tired" armB={55} propB="phone" headRot={shake} look={-1} /></g>
      </Layer>
      <PopIcon t={t} kind="school" from={55.2} to={999} x={1680} y={330} size={170} cross />
    </AbsoluteFill>
  );
};

// ---------- S6: বৃদ্ধাশ্রমের গেট ----------
export const S6: React.FC = () => {
  const t = useT(57.52);
  const seated = t < 61.0;
  const rx = lerp(ease((t - 57.52) / 1.8), 0, 1, -380, 330);
  const kx = lerp(ease((t - 61.06) / 1.8), 0, 1, 1700, 1340);
  const bagOnRakib = t < 63.3;
  const baba = t < 65.2 ? 6 : t < 66.4 ? lerp(t, 65.2, 66.4, 6, 45) : t < 70.3 ? 72 : lerp(t, 70.3, 71, 72, 6);
  const babaNotes = t >= 66.4 && t < 70.3;
  const rAArm = t < 68 ? 4 : t < 69 ? lerp(t, 68, 69, 4, 60) : t < 70.3 ? 60 : lerp(t, 70.3, 72, 60, 22);
  const rNotes = t >= 70.3;
  const talkR = t > 73.8 && t < 75.2;
  const leaving = t >= 77.28;
  const rX = leaving ? lerp(t, 77.28, 79.2, 1020, 560) : 1020;
  return (
    <AbsoluteFill>
      <GateWall />
      <Layer>
        <Rickshaw x={rx} y={930} s={1.1} moving={t < 59.3}>
          {seated && <>
            <Person who="rakib" x={-85} y={20} s={0.95} expr="tired" propA={null} />
            <Person who="baba" x={85} y={20} s={0.95} expr="neutral" />
          </>}
        </Rickshaw>
        {!seated && <>
          <Person who="baba" x={700} y={960} s={1.5} expr="neutral" propA="umbrella" armA={6} armB={baba} propB={babaNotes ? 'notes' : null} talk={t > 70.84 && t < 73.62} />
          <Person who="rakib" x={rX} y={960} s={1.5} flip={leaving} walk={leaving} expr={t > 75.2 ? 'sad' : 'tired'} talk={talkR} tremble={t > 75.2 && !leaving}
            propA={bagOnRakib ? 'bag' : rNotes ? 'notes' : null} armA={rNotes ? rAArm : rAArm} armB={4} />
          <Person who="karim" x={kx} y={960} s={1.5} flip={t < 62.9} walk={t < 62.9} expr="happy" propB="notebook" armB={14} propA={bagOnRakib ? null : 'bag'} armA={t > 62.5 && t < 63.3 ? 45 : 6} />
        </>}
      </Layer>
      {!seated && <Badge t={t} from={61.2} to={64.5} x={1340 + BADGE_DX - 30} y={430} text="করিম কাকা" color="#15803d" />}
      <PopIcon t={t} kind="money" from={66.4} to={70.3} x={880} y={500} size={170} wob />
      <Bubble t={t} from={70.84} to={73.62} x={330} y={110} w={860} tail={370} text="রাখ, ফেরার রিকশা ভাড়াটা লাগবে তোর।" />
    </AbsoluteFill>
  );
};

// ---------- S7: মোড় থেকে শেষ দৃশ্য ----------
export const S7: React.FC = () => {
  const t = useT(79.2);
  const rx = lerp(t, 79.2, 80.6, 150, 480);
  const walking = t < 80.6;
  const open = t >= 85.7;
  const zoom = lerp(t, 85.7, 90.4, 1, 1.35);
  const pOpen = usePop(t, 85.7);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '1350px 700px'}}>
        <Street speed={0} />
        <Layer>
          <g transform="translate(1180,470) scale(.55)" stroke="#222" strokeWidth={4} strokeLinejoin="round">
            <rect x={0} y={0} width={60} height={560} fill="#9a7b5a" /><rect x={620} y={0} width={60} height={560} fill="#9a7b5a" />
            <rect x={60} y={0} width={560} height={20} fill="#333" />
            {Array.from({length: 11}).map((_, i) => <line key={i} x1={85 + i * 51} y1={20} x2={85 + i * 51} y2={560} stroke="#333" strokeWidth={7} />)}
          </g>
          <Person who="baba" x={1350} y={800} s={0.5} expr="neutral" propB={open ? null : 'umbrella'} armB={open ? 15 : 6} openUmbrella={open} />
          <Person who="rakib" x={rx} y={1010} s={1.6} walk={walking} expr="sad" look={t > 80.66 ? 1 : 0} tremble={t > 82} />
        </Layer>
        <Icon kind="sun" x={1700} y={170} size={260} wobble={t * 12} />
      </AbsoluteFill>
      <PopIcon t={t} kind="cloud" from={88.02} to={999} x={960} y={230} size={300} cross />
    </AbsoluteFill>
  );
};
