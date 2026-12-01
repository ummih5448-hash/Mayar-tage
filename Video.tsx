import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {S1, S2, S3, S4, S5, S6, S7} from './scenes/Scenes';
import {Caption, useT} from './components/UI';
import {SCENE_START, TOTAL, f} from './data';

const Fade: React.FC<{children: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{opacity: interpolate(fr, [0, 6], [0, 1], {extrapolateRight: 'clamp'})}}>{children}</AbsoluteFill>;
};
const Caps: React.FC = () => <Caption t={useT(0)} />;
const SCENES = [S1, S2, S3, S4, S5, S6, S7];

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Audio src={staticFile('voice.mp3')} />
    {SCENES.map((Sc, i) => {
      const from = f(SCENE_START[i]);
      const end = i + 1 < SCENES.length ? f(SCENE_START[i + 1]) : TOTAL;
      return (
        <Sequence key={i} from={from} durationInFrames={end - from}>
          <Fade><Sc /></Fade>
        </Sequence>
      );
    })}
    <Caps />
  </AbsoluteFill>
);
