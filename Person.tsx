import React from 'react';
import {useCurrentFrame} from 'remotion';

export type Expr = 'neutral' | 'sad' | 'happy' | 'surprised' | 'tired' | 'cry';
export type Who = 'rakib' | 'baba' | 'rina' | 'karim' | 'kid';
export type Prop = 'umbrella' | 'notebook' | 'phone' | 'bag' | 'notes' | 'cloth' | null;

const O = '#222222';
const SW = 2.5;
const CFG: Record<Who, any> = {
  rakib: {skin: '#e8b88c', hair: '#222', top: '#8fc4ee', pants: '#2b2b2b', outfit: 'shirt', bags: true},
  baba: {skin: '#e0b48a', hair: '#9b9b9b', top: '#ffffff', pants: '#ffffff', outfit: 'punjabi', beard: true, watch: true},
  rina: {skin: '#e3b48e', hair: '#1d1d1d', top: '#8e1f2f', pants: '#8e1f2f', outfit: 'saree', braid: true, bindi: true},
  karim: {skin: '#d9a67c', hair: '#333', top: '#a9a9a9', pants: '#2e8b4a', outfit: 'lungi', must: true},
  kid: {skin: '#e8b88c', hair: '#222', top: '#e5534b', pants: '#3b5ba5', outfit: 'shirt'},
};

const HandProp: React.FC<{p: Prop}> = ({p}) => {
  if (!p) return null;
  if (p === 'umbrella')
    return (
      <g stroke={O} strokeWidth={SW} strokeLinejoin="round">
        <path d="M-3 118 L-3 126 Q-3 138 -14 136" fill="none" stroke="#6b4423" strokeWidth={7} />
        <path d="M-9 132 L9 132 L4 250 L-4 250 Z" fill="#2a2a2a" />
        <path d="M-9 190 L-3 200 L-9 206 Z" fill="#cfcfcf" />
        <path d="M9 215 L3 222 L8 232 Z" fill="#cfcfcf" />
        <line x1="0" y1="250" x2="0" y2="262" />
      </g>
    );
  if (p === 'notebook')
    return (
      <g stroke={O} strokeWidth={SW}>
        <rect x={-34} y={110} width={68} height={86} rx={6} fill="#3a6ea5" />
        <rect x={-20} y={124} width={40} height={20} fill="#fff" />
      </g>
    );
  if (p === 'phone')
    return (
      <g stroke={O} strokeWidth={SW}>
        <rect x={-20} y={96} width={40} height={68} rx={8} fill="#222" />
        <rect x={-15} y={103} width={30} height={50} rx={4} fill="#8fd3ff" />
      </g>
    );
  if (p === 'bag')
    return (
      <g stroke={O} strokeWidth={SW}>
        <path d="M-22 134 Q0 100 22 134" fill="none" strokeWidth={5} />
        <rect x={-50} y={134} width={100} height={88} rx={20} fill="#7a8f5a" />
        <rect x={-50} y={134} width={100} height={20} rx={10} fill="#5e7243" />
      </g>
    );
  if (p === 'notes')
    return (
      <g stroke={O} strokeWidth={SW}>
        <rect x={-28} y={96} width={56} height={30} rx={3} fill="#8bc98b" transform="rotate(-14 0 110)" />
        <rect x={-28} y={100} width={56} height={30} rx={3} fill="#a5d8a5" transform="rotate(6 0 110)" />
        <rect x={-28} y={104} width={56} height={30} rx={3} fill="#bfe8bf" />
        <circle cx={0} cy={119} r={7} fill="none" />
      </g>
    );
  // cloth: corner of a white punjabi held in hand
  return (
    <g stroke={O} strokeWidth={SW} strokeLinejoin="round">
      <path d="M0 126 L70 70 L130 150 L96 230 L10 180 Z" fill="#fff" />
      <path d="M70 70 L96 120" fill="none" />
    </g>
  );
};

export const Person: React.FC<{
  who: Who; x: number; y: number; s?: number; flip?: boolean; expr?: Expr; talk?: boolean;
  armA?: number; armB?: number; propA?: Prop; propB?: Prop; walk?: boolean; sit?: boolean;
  tremble?: boolean; openUmbrella?: boolean; look?: number; headRot?: number; opacity?: number;
}> = ({who, x, y, s = 1.5, flip, expr = 'neutral', talk, armA = 4, armB = 4, propA = null, propB = null,
  walk, sit, tremble, openUmbrella, look = 0, headRot = 0, opacity = 1}) => {
  const frame = useCurrentFrame();
  const c = CFG[who];
  const bob = Math.sin(frame / 14) * 4;
  const jx = tremble ? Math.sin(frame * 2.4) * 3.5 : 0;
  const sw = walk ? Math.sin(frame / 3.2) : 0;
  const blink = frame % 96 < 4;
  const mouthStep = [1, 2, 1, 0][Math.floor(frame / 4) % 4];
  const mouth = talk ? mouthStep : -1;
  const eyeY = -338;
  const my = c.beard || c.must ? -298 : -308;
  const aA = armA + sw * 22;
  const aB = armB - sw * 22;
  const sleeve = c.outfit === 'saree' ? c.top : c.top;
  const legCol = c.outfit === 'lungi' ? c.skin : c.pants;
  const skirtY = c.outfit === 'punjabi' ? -70 : -20;

  const Eye = (cx: number) => {
    if (blink || expr === 'tired')
      return <path d={`M${cx - 9} ${eyeY} Q${cx} ${eyeY + (expr === 'tired' ? 4 : 6)} ${cx + 9} ${eyeY}`} stroke={O} strokeWidth={3} fill="none" />;
    const r = expr === 'surprised' ? 9 : 7;
    return (
      <g>
        {expr === 'surprised' && <circle cx={cx} cy={eyeY} r={13} fill="#fff" stroke={O} strokeWidth={2} />}
        <circle cx={cx + look * 4} cy={eyeY} r={r} fill={O} />
      </g>
    );
  };
  const brow = (side: -1 | 1) => {
    const ix = 8 * side, ox = 32 * side;
    let iy = -360, oy = -360;
    if (expr === 'sad' || expr === 'cry') { iy = -366; oy = -354; }
    if (expr === 'tired') { iy = -357; oy = -353; }
    if (expr === 'surprised') { iy = oy = -372; }
    return <line x1={ix} y1={iy} x2={ox} y2={oy} stroke={O} strokeWidth={4} strokeLinecap="round" />;
  };
  const Mouth = () => {
    if (mouth === 0) return <line x1={-10} y1={my} x2={10} y2={my} stroke={O} strokeWidth={3.5} strokeLinecap="round" />;
    if (mouth === 1) return <ellipse cx={0} cy={my + 2} rx={9} ry={6} fill="#8b2c2c" stroke={O} strokeWidth={2.5} />;
    if (mouth === 2) return <ellipse cx={0} cy={my + 4} rx={12} ry={12} fill="#8b2c2c" stroke={O} strokeWidth={2.5} />;
    if (expr === 'happy') return <path d={`M-14 ${my - 2} Q0 ${my + 16} 14 ${my - 2}`} stroke={O} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
    if (expr === 'sad' || expr === 'cry' || expr === 'tired') return <path d={`M-12 ${my + 6} Q0 ${my - 6} 12 ${my + 6}`} stroke={O} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
    if (expr === 'surprised') return <ellipse cx={0} cy={my + 4} rx={8} ry={11} fill="#8b2c2c" stroke={O} strokeWidth={2.5} />;
    return <line x1={-9} y1={my} x2={9} y2={my} stroke={O} strokeWidth={3.5} strokeLinecap="round" />;
  };

  const Arm = (sx: 1 | -1, ang: number, prop: Prop, mark?: boolean) => (
    <g transform={`translate(${62 * sx},-250) rotate(${ang * (sx === 1 ? -1 : 1)})`}>
      <rect x={-14} y={-14} width={28} height={124} rx={14} fill={sleeve} stroke={O} strokeWidth={SW} />
      {mark && <rect x={-13} y={104} width={26} height={11} fill="#f6e6d2" />}
      <circle cx={0} cy={128} r={17} fill={c.skin} stroke={O} strokeWidth={SW} />
      <HandProp p={prop} />
    </g>
  );
  const Leg = (sx: 1 | -1, ang: number) => (
    <g transform={`translate(${28 * sx},-140) rotate(${ang})`}>
      <rect x={-16} y={0} width={32} height={134} rx={16} fill={legCol} stroke={O} strokeWidth={SW} />
      <ellipse cx={4 * sx} cy={136} rx={26} ry={12} fill="#2a2a2a" stroke={O} strokeWidth={SW} />
    </g>
  );

  return (
    <g opacity={opacity} transform={`translate(${x + jx},${y + (sit ? 0 : bob)}) scale(${flip ? -s : s},${s})`}>
      {!sit && Leg(-1, sw * 24)}
      {!sit && Leg(1, -sw * 24)}
      {c.braid && <g><line x1={44} y1={-300} x2={60} y2={-150} stroke={O} strokeWidth={30} strokeLinecap="round" /><line x1={44} y1={-300} x2={60} y2={-150} stroke={c.hair} strokeWidth={25} strokeLinecap="round" /></g>}
      {/* torso */}
      {c.outfit === 'saree' && <path d="M-58 -270 L58 -270 L82 -20 L-82 -20 Z" fill={c.top} stroke={O} strokeWidth={SW} strokeLinejoin="round" />}
      {c.outfit === 'punjabi' && <rect x={-60} y={-270} width={120} height={200} rx={32} fill="#fff" stroke={O} strokeWidth={SW} />}
      {c.outfit === 'lungi' && (<g>
        <rect x={-68} y={-160} width={136} height={125} rx={14} fill={c.pants} stroke={O} strokeWidth={SW} />
        {[-40, -10, 20, 48].map(v => <line key={v} x1={v} y1={-160} x2={v} y2={-35} stroke="#1c5f33" strokeWidth={5} />)}
        {[-125, -85].map(v => <line key={v} x1={-68} y1={v} x2={68} y2={v} stroke="#1c5f33" strokeWidth={5} />)}
        <rect x={-58} y={-270} width={116} height={125} rx={32} fill={c.top} stroke={O} strokeWidth={SW} />
      </g>)}
      {c.outfit === 'shirt' && <rect x={-58} y={-270} width={116} height={150} rx={34} fill={c.top} stroke={O} strokeWidth={SW} />}
      {c.outfit === 'shirt' && <path d="M-16 -270 L0 -246 L16 -270" fill="#fff" stroke={O} strokeWidth={SW} />}
      {c.outfit === 'punjabi' && (<g stroke={O} strokeWidth={SW}><line x1={0} y1={-262} x2={0} y2={-170} />{[-245, -215, -185].map(v => <circle key={v} cx={0} cy={v} r={3.5} fill="#bbb" />)}</g>)}
      {c.outfit === 'saree' && <path d="M-58 -270 L58 -270 L-30 -90 Z" fill="#a82a3d" stroke={O} strokeWidth={SW} strokeLinejoin="round" />}
      {c.outfit === 'lungi' && <path d="M-56 -266 L-8 -190 L-4 -178 L-64 -250 Z" fill="#fff" stroke="#c0392b" strokeWidth={4} />}
      {sit && <rect x={-60} y={-134} width={120} height={4} fill="none" />}
      {Arm(-1, aA, propA, c.watch)}
      {Arm(1, aB, propB)}
      {openUmbrella && (<g>
        <line x1={96} y1={-125} x2={96} y2={-440} stroke={O} strokeWidth={9} strokeLinecap="round" />
        <path d="M-70 -440 A166 150 0 0 1 262 -440 Q 200 -462 179 -440 Q 96 -470 13 -440 Q -8 -462 -70 -440 Z" fill="#2a2a2a" stroke={O} strokeWidth={SW} strokeLinejoin="round" />
        {[-40, 40, 96, 152, 220].map(v => <line key={v} x1={96} y1={-590} x2={v} y2={-444} stroke="#555" strokeWidth={3} />)}
      </g>)}
      {/* head */}
      <g transform={`rotate(${headRot} 0 -280)`}>
        <circle cx={-52} cy={-330} r={12} fill={c.skin} stroke={O} strokeWidth={SW} />
        <circle cx={52} cy={-330} r={12} fill={c.skin} stroke={O} strokeWidth={SW} />
        <ellipse cx={0} cy={-330} rx={52} ry={56} fill={c.skin} stroke={O} strokeWidth={SW} />
        {c.beard && <path d="M-50 -326 Q-54 -250 0 -258 Q54 -250 50 -326 Q40 -292 0 -290 Q-40 -292 -50 -326 Z" fill="#f4f4f4" stroke={O} strokeWidth={SW} />}
        {c.beard && <g fill="#f4f4f4" stroke={O} strokeWidth={2}><ellipse cx={-15} cy={-311} rx={17} ry={7} /><ellipse cx={15} cy={-311} rx={17} ry={7} /></g>}
        {c.must && <g fill="#222" stroke={O} strokeWidth={2}><ellipse cx={-17} cy={-311} rx={22} ry={9} /><ellipse cx={17} cy={-311} rx={22} ry={9} /></g>}
        <path d="M-54 -332 C-62 -410 62 -410 54 -332 C42 -372 -42 -372 -54 -332 Z" fill={c.hair} stroke={O} strokeWidth={SW} strokeLinejoin="round" />
        {who === 'baba' && <path d="M-40 -362 Q-10 -380 20 -368" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />}
        {c.bags && <g stroke="#9a7a66" strokeWidth={3} fill="none"><path d="M-30 -326 Q-20 -320 -10 -326" /><path d="M10 -326 Q20 -320 30 -326" /></g>}
        {c.bindi && <circle cx={0} cy={-366} r={5} fill="#c0171d" />}
        {Eye(-20)}{Eye(20)}
        {brow(-1)}{brow(1)}
        {expr === 'cry' && [-20, 20].map(v => <ellipse key={v} cx={v} cy={-322 + ((frame * 2.2 + v) % 36)} rx={5} ry={8} fill="#5bb8f5" stroke={O} strokeWidth={1.5} />)}
        <Mouth />
      </g>
    </g>
  );
};
