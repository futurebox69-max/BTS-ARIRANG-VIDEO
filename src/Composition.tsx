import React from 'react';
import { useCurrentFrame, Audio, staticFile } from 'remotion';
import { Opening } from './sections/Opening';
import { Section1Facts } from './sections/Section1Facts';
import { Section2Structure } from './sections/Section2Structure';
import { Section3Fandom } from './sections/Section3Fandom';
import { Section4Changes } from './sections/Section4Changes';
import { Section5Center } from './sections/Section5Center';
import { Closing } from './sections/Closing';

// Total: 35100 frames @ 30fps = 1170 seconds = 19:30
// Section timing (frames):
//   Opening:   0     ~ 2700  (90s)
//   Section1:  2700  ~ 9000  (210s)
//   Section2:  9000  ~ 16200 (240s)
//   Section3:  16200 ~ 23400 (240s)
//   Section4:  23400 ~ 28800 (180s)
//   Section5:  28800 ~ 32400 (120s)
//   Closing:   32400 ~ 35100 (90s)

const AUDIO_FILE = 'narration.mp3';

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();

  const renderSection = () => {
    if (frame < 1770)  return <Opening />;
    if (frame < 5884)  return <Section1Facts />;
    if (frame < 10596) return <Section2Structure />;
    if (frame < 15308) return <Section3Fandom />;
    if (frame < 18847) return <Section4Changes />;
    if (frame < 21214) return <Section5Center />;
    return <Closing />;
  };

  return (
    <div style={{ width: 1920, height: 1080, background: '#0a0e27', overflow: 'hidden' }}>
      {/* Audio layer — narration.mp3 (1169.8s) */}
      <Audio src={staticFile(AUDIO_FILE)} />
      {renderSection()}
    </div>
  );
};
