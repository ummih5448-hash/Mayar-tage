import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {FPS, W, H, TOTAL} from './data';
export const Root: React.FC = () => (
  <Composition id="RakibStory" component={Video} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
);
