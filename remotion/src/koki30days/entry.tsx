import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {KokiCharacterProfile, KokiCharacterShowcase} from './KokiCharacterShowcase';

const KokiRemotionRoot: React.FC = () => (
  <>
    <Composition id="KokiCharacterGallery" component={KokiCharacterShowcase} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="KokiConceptCozy" component={KokiCharacterProfile} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{variant: 'cozy'}} />
    <Composition id="KokiConceptLanky" component={KokiCharacterProfile} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{variant: 'lanky'}} />
    <Composition id="KokiConceptSporty" component={KokiCharacterProfile} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{variant: 'sporty'}} />
    <Composition id="KokiConceptCreative" component={KokiCharacterProfile} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{variant: 'creative'}} />
    <Composition id="KokiConceptStreet" component={KokiCharacterProfile} durationInFrames={300} fps={30} width={1080} height={1920} defaultProps={{variant: 'street'}} />
  </>
);

registerRoot(KokiRemotionRoot);
