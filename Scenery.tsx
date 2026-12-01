import React from 'react';
import {useCurrentFrame} from 'remotion';
import {W, H} from '../data';
import {fontFamily} from './UI';
const O = '#222222';
const S = {stroke: O, strokeWidth: 3, strokeLinejoin: 'round' as const};
const Full: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);

export const Room: React.FC<{door?: boolean}> = ({door}) => (
  <Full>
    <rect width={W} height={H} fill="#f3e2c3" />
    <rect y={870} width={W} height={210} fill="#b98b5e" />
    <rect y={862} width={W} height={10} fill="#8d6640" />
    <g {...S}><rect x={170} y={150} width={330} height={330} fill="#bfe6ff" /><line x1={335} y1={150} x2={335} y2={480} /><line x1={170} y1={315} x2={500} y2={315} />
      <path d="M150 140 L230 140 L215 500 L150 500 Z" fill="#e8786a" /><path d="M520 140 L440 140 L455 500 L520 500 Z" fill="#e8786a" /></g>
    <g {...S}><rect x={760} y={170} width={200} height={140} fill="#fff" /><rect x={778} y={188} width={164} height={104} fill="#a8d5a2" /></g>
    {door ? (
      <g {...S}><rect x={1480} y={140} width={380} height={740} fill="#8d5a34" /><rect x={1510} y={175} width={140} height={300} fill="#7a4c2b" /><rect x={1690} y={175} width={140} height={300} fill="#7a4c2b" /><circle cx={1500} cy={520} r={14} fill="#ffd23f" /></g>
    ) : (
      <g {...S}><rect x={1450} y={180} width={190} height={240} fill="#fff" /><rect x={1450} y={180} width={190} height={55} fill="#e55" />{[0, 1, 2].map(i => [0, 1, 2, 3].map(j => <circle key={`${i}${j}`} cx={1485 + i * 60} cy={270 + j * 36} r={4} fill={O} />))}</g>
    )}
  </Full>
);

export const Chowki: React.FC<{x: number; top: number; w?: number}> = ({x, top, w = 760}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
    <g {...S}>
      <rect x={x - w / 2} y={top} width={w} height={34} rx={8} fill="#9a6a3f" />
      <rect x={x - w / 2 + 30} y={top + 34} width={46} height={150} fill="#7e522e" />
      <rect x={x + w / 2 - 76} y={top + 34} width={46} height={150} fill="#7e522e" />
      <rect x={x - w / 2 + 76} y={top + 34} width={w - 152} height={50} fill="#b48252" />
    </g>
  </svg>
);

export const Street: React.FC<{speed?: number}> = ({speed = 7}) => {
  const fr = useCurrentFrame();
  const off = (fr * speed) % 1920;
  const row = (dx: number) => (
    <g transform={`translate(${dx},0)`} {...S}>
      <rect x={20} y={330} width={420} height={470} fill="#e9a76b" /><rect x={60} y={430} width={340} height={200} fill="#f7f1e0" /><path d="M40 430 L420 430 L440 380 L20 380 Z" fill="#e15b5b" /><rect x={110} y={680} width={90} height={120} fill="#6b4423" />
      <rect x={480} y={250} width={380} height={550} fill="#8db3d6" />{[0, 1, 2, 3].map(i => [0, 1].map(j => <rect key={`${i}${j}`} x={520 + j * 160} y={290 + i * 120} width={90} height={80} fill="#f7f1e0" />))}
      <rect x={900} y={360} width={470} height={440} fill="#9bc79a" /><path d="M880 480 L1390 480 L1410 430 L860 430 Z" fill="#f5c542" /><rect x={960} y={520} width={340} height={160} fill="#f7f1e0" />
      <rect x={1420} y={290} width={460} height={510} fill="#d98a8a" />{[0, 1, 2].map(i => <rect key={i} x={1470 + i * 130} y={340} width={90} height={110} fill="#f7f1e0" />)}<rect x={1520} y={600} width={120} height={200} fill="#6b4423" />
    </g>
  );
  return (
    <Full>
      <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0ff" /><stop offset="1" stopColor="#e6f6ff" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#sk)" />
      <circle cx={1650} cy={150} r={60} fill="#ffe066" />
      {row(-off)}{row(1920 - off)}
      <rect y={800} width={W} height={280} fill="#6f6f78" />
      <rect y={796} width={W} height={14} fill="#a8a8b0" />
      {Array.from({length: 8}).map((_, i) => <rect key={i} x={((i * 300 - off * 1.4) % 2400 + 2400) % 2400 - 200} y={940} width={150} height={16} fill="#f2f2f2" />)}
    </Full>
  );
};

export const Rickshaw: React.FC<{x: number; y: number; s?: number; moving?: boolean; children?: React.ReactNode}> = ({x, y, s = 1.5, moving, children}) => {
  const fr = useCurrentFrame();
  const bob = moving ? Math.sin(fr / 2.5) * 3 : 0;
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
      <g {...S}>
        <path d="M-240 -230 Q0 -560 240 -230 Z" fill="#d9534f" />
        <path d="M-150 -240 Q0 -470 150 -240" fill="none" stroke="#ffd23f" strokeWidth={8} />
        <rect x={-210} y={-250} width={420} height={170} fill="#f2c14e" />
        <ellipse cx={-262} cy={-60} rx={20} ry={78} fill="#2a2a2a" /><ellipse cx={262} cy={-60} rx={20} ry={78} fill="#2a2a2a" />
      </g>
      {children}
      <g {...S}>
        <rect x={-240} y={-110} width={480} height={110} rx={14} fill="#2f6f9f" />
        {[-150, 0, 150].map(v => <g key={v}><circle cx={v} cy={-55} r={26} fill="#ffd23f" /><circle cx={v} cy={-55} r={10} fill="#d9534f" /></g>)}
      </g>
    </g>
  );
};

export const GateWall: React.FC = () => (
  <Full>
    <defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9bd6ff" /><stop offset="1" stopColor="#e9f7ff" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#sk2)" />
    <g {...S}><rect x={1150} y={180} width={700} height={400} fill="#e8d6b8" />{[0, 1, 2, 3].map(i => <rect key={i} x={1200 + i * 160} y={240} width={90} height={110} fill="#bfe6ff" />)}</g>
    <rect y={860} width={W} height={220} fill="#8aa56e" />
    <rect y={780} width={W} height={90} fill="#c9b79c" />
    <g {...S}><rect x={1020} y={430} width={80} height={440} fill="#9a7b5a" /><rect x={1780} y={430} width={80} height={440} fill="#9a7b5a" />
      <rect x={1100} y={430} width={680} height={22} fill="#333" />
      {Array.from({length: 14}).map((_, i) => <g key={i}><line x1={1120 + i * 48} y1={452} x2={1120 + i * 48} y2={870} stroke="#333" strokeWidth={8} /><path d={`M${1112 + i * 48} 452 L${1120 + i * 48} 430 L${1128 + i * 48} 452`} fill="#333" /></g>)}
      <rect x={1180} y={330} width={520} height={90} rx={16} fill="#2f6f9f" /></g>
    <text x={1440} y={394} fontSize={50} fontWeight={700} textAnchor="middle" fill="#fff" fontFamily={fontFamily}>শান্তিনীড় বৃদ্ধাশ্রম</text>
  </Full>
);
