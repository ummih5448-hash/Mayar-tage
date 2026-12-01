import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {NOCAP, FPS} from '../data';
import captions from '../captions.json';

export const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});
const O = '#222222';

/** absolute time (sec) inside a scene that starts at `start` */
export const useT = (start: number) => start + useCurrentFrame() / FPS;

/** 0→1 spring pop between times; fades out at `end` */
export const usePop = (t: number, from: number, to = 1e9) => {
  const {fps} = useVideoConfig();
  const fr = Math.max(0, Math.round((t - from) * fps));
  const sp = t < from ? 0 : spring({frame: fr, fps, config: {damping: 11, stiffness: 150}});
  const out = t > to ? Math.max(0, 1 - (t - to) / 0.25) : 1;
  return sp * out;
};

export const Bubble: React.FC<{t: number; from: number; to: number; x: number; y: number; w: number; tail: number; text: string; thought?: boolean}> =
({t, from, to, x, y, w, tail, text, thought}) => {
  const p = usePop(t, from, to);
  if (p <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${p})`, transformOrigin: `${tail}px 100%`, fontFamily}}>
      <div style={{background: '#fff', border: `4px solid ${O}`, borderRadius: thought ? 60 : 30, padding: '20px 30px', fontSize: 54, fontWeight: 700, color: O, textAlign: 'center', lineHeight: 1.25}}>{text}</div>
      {thought ? (
        <>
          <div style={{position: 'absolute', left: tail - 10, bottom: -38, width: 30, height: 30, borderRadius: 30, background: '#fff', border: `4px solid ${O}`}} />
          <div style={{position: 'absolute', left: tail - 30, bottom: -66, width: 18, height: 18, borderRadius: 18, background: '#fff', border: `4px solid ${O}`}} />
        </>
      ) : (
        <div style={{position: 'absolute', left: tail - 18, bottom: -18, width: 36, height: 36, background: '#fff', borderRight: `4px solid ${O}`, borderBottom: `4px solid ${O}`, transform: 'rotate(45deg)'}} />
      )}
    </div>
  );
};

export const Badge: React.FC<{t: number; from: number; to: number; x: number; y: number; text: string; color: string}> = ({t, from, to, x, y, text, color}) => {
  const p = usePop(t, from, to);
  if (p <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${p})`, background: color, border: `3px solid ${O}`, borderRadius: 40, padding: '6px 28px', fontFamily, fontWeight: 700, fontSize: 40, color: '#fff', textShadow: '0 2px 0 rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>{text}</div>
  );
};

export const NoteCard: React.FC<{t: number; from: number; to: number; x: number; y: number; w?: number; rot?: number; children: React.ReactNode; bg?: string}> =
({t, from, to, x, y, w = 520, rot = -3, children, bg = '#fff8c9'}) => {
  const p = usePop(t, from, to);
  if (p <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `rotate(${rot}deg) scale(${p})`, background: bg, border: `4px solid ${O}`, borderRadius: 16, padding: '18px 24px', fontFamily, fontWeight: 700, fontSize: 52, color: O, textAlign: 'center', boxShadow: '8px 10px 0 rgba(0,0,0,.18)'}}>
      <div style={{position: 'absolute', left: '50%', top: -18, width: 70, height: 30, marginLeft: -35, background: 'rgba(230,80,80,.85)', border: `3px solid ${O}`, borderRadius: 6}} />
      {children}
    </div>
  );
};

const HL = ['বাবা', 'ছাতা', 'কালো', 'রাকিব', 'রিকশা', 'নোট', 'টাকা', 'ফোন', 'স্কুল', 'গেট', 'আকাশ', 'মেঘ', 'বর্ষা', 'ব্যাগ', 'চৌকি', 'কতদিন', 'তিনবার', 'বৃদ্ধাশ্রম', 'পাঞ্জাবি'];

export const Caption: React.FC<{t: number}> = ({t}) => {
  const {fps} = useVideoConfig();
  if (NOCAP.some(([a, b]) => t >= a && t < b)) return null;
  const c = (captions as {s: number; e: number; t: string}[]).find(k => t >= k.s && t < k.e);
  if (!c) return null;
  const fr = Math.round((t - c.s) * fps);
  const sp = spring({frame: fr, fps, config: {damping: 14, stiffness: 160}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center', opacity: sp, transform: `translateY(${(1 - sp) * 30}px)`}}>
      <div style={{fontFamily, fontWeight: 700, fontSize: 64, color: '#fff', background: 'rgba(20,20,30,.62)', padding: '8px 40px', borderRadius: 24, whiteSpace: 'nowrap', textShadow: '0 3px 0 rgba(0,0,0,.4)'}}>
        {c.t.split(' ').map((w, i) => (
          <span key={i} style={HL.some(h => w.includes(h)) ? {color: '#ffd23f'} : undefined}>{w}{' '}</span>
        ))}
      </div>
    </div>
  );
};

export type IconKind = 'bag' | 'punjabi' | 'towel' | 'pills' | 'umbrella' | 'money' | 'question' | 'phone' | 'school' | 'cloud' | 'sun';
export const Icon: React.FC<{kind: IconKind; x: number; y: number; size?: number; p?: number; cross?: boolean; wobble?: number}> = ({kind, x, y, size = 200, p = 1, cross, wobble = 0}) => {
  if (p <= 0.01) return null;
  const st = {stroke: O, strokeWidth: 5, strokeLinejoin: 'round' as const};
  let g: React.ReactNode = null;
  if (kind === 'punjabi') g = <path d="M30 20 L70 10 Q100 30 130 10 L170 20 L190 80 L160 90 L155 190 L45 190 L40 90 L10 80 Z" fill="#fff" {...st} />;
  if (kind === 'towel') g = <g {...st}><rect x={30} y={30} width={140} height={140} rx={10} fill="#fff" />{[60, 100, 140].map(v => <line key={v} x1={v} y1={30} x2={v} y2={170} stroke="#d94141" />)}{[60, 100, 140].map(v => <line key={v} x1={30} y1={v} x2={170} y2={v} stroke="#d94141" />)}</g>;
  if (kind === 'pills') g = <g {...st}><rect x={30} y={60} width={140} height={100} rx={12} fill="#dfe8f0" />{[60, 100, 140].map(a => [90, 130].map(b => <circle key={`${a}${b}`} cx={a} cy={b} r={14} fill="#ff9f43" />))}</g>;
  if (kind === 'umbrella') g = <g {...st}><path d="M20 100 A80 80 0 0 1 180 100 Q150 85 140 100 Q100 80 60 100 Q50 85 20 100 Z" fill="#2a2a2a" /><line x1={100} y1={100} x2={100} y2={175} /><path d="M100 175 Q100 195 82 190" fill="none" stroke="#6b4423" strokeWidth={8} /></g>;
  if (kind === 'bag') g = <g {...st}><path d="M60 70 Q100 20 140 70" fill="none" strokeWidth={7} /><rect x={30} y={70} width={140} height={110} rx={24} fill="#7a8f5a" /></g>;
  if (kind === 'money') g = <g {...st}><rect x={20} y={55} width={160} height={90} rx={10} fill="#8bc98b" /><circle cx={100} cy={100} r={26} fill="#bfe8bf" /><text x={100} y={112} fontSize={34} fontWeight={700} textAnchor="middle" fill={O} stroke="none" fontFamily={fontFamily}>৳</text></g>;
  if (kind === 'question') g = <g><circle cx={100} cy={100} r={80} fill="#ffd23f" {...st} /><text x={100} y={142} fontSize={120} fontWeight={700} textAnchor="middle" fill={O} fontFamily={fontFamily}>?</text></g>;
  if (kind === 'phone') g = <g {...st}><rect x={55} y={15} width={90} height={170} rx={16} fill="#222" /><rect x={65} y={32} width={70} height={130} rx={6} fill="#8fd3ff" /></g>;
  if (kind === 'school') g = <g {...st}><rect x={20} y={80} width={160} height={100} fill="#e8c27a" /><path d="M10 82 L100 25 L190 82 Z" fill="#c0392b" /><rect x={80} y={120} width={40} height={60} fill="#6b4423" /><line x1={100} y1={25} x2={100} y2={-5} /><path d="M100 -5 L135 5 L100 15" fill="#ff4d4d" /></g>;
  if (kind === 'cloud') g = <path d="M50 150 Q10 150 15 115 Q20 85 55 90 Q65 45 110 55 Q150 45 160 90 Q195 95 188 130 Q185 150 160 150 Z" fill="#fff" {...st} />;
  if (kind === 'sun') g = <g {...st}><circle cx={100} cy={100} r={44} fill="#ffd23f" />{Array.from({length: 10}).map((_, i) => <line key={i} x1={100 + 62 * Math.cos(i * 0.628)} y1={100 + 62 * Math.sin(i * 0.628)} x2={100 + 86 * Math.cos(i * 0.628)} y2={100 + 86 * Math.sin(i * 0.628)} />)}</g>;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${p}) rotate(${wobble}deg)`, overflow: 'visible'}}>
      {g}
      {cross && <g stroke="#e02424" strokeWidth={14} strokeLinecap="round"><line x1={30} y1={30} x2={170} y2={170} /><line x1={170} y1={30} x2={30} y2={170} /></g>}
    </svg>
  );
};

export const Vignette: React.FC<{color?: string}> = ({color = 'rgba(0,0,0,.45)'}) => (
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, ${color} 100%)`}} />
);
export const lerp = (t: number, a: number, b: number, v0: number, v1: number) => interpolate(t, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
