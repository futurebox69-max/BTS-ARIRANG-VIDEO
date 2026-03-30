import { registerRoot, Composition } from 'remotion';
import { MainVideo } from './Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BTS-ARIRANG"
        component={MainVideo}
        durationInFrames={22983}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
