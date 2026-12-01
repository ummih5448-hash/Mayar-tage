export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const TOTAL = 2714; // 90.44s
export const f = (t: number) => Math.round(t * FPS);
// scene start times (seconds)
export const SCENE_START = [0, 9.6, 23.7, 35.1, 47.7, 57.52, 79.2];
// windows (seconds) where the bottom caption is hidden (speech/thought bubbles, text cards)
export const NOCAP: [number, number][] = [
  [0.1, 2.4], [3.2, 6.35], [30.1, 33.3], [33.3, 35.06], [47.7, 57.5], [70.8, 73.7],
];
