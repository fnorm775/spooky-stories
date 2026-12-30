import {registerRoot,Composition} from 'remotion';import {Film} from './Film';import tl from '../episode/tl.json';
registerRoot(()=><Composition id="Short" component={Film} fps={30} width={1080} height={1920} durationInFrames={Math.round(tl[tl.length-1].end*30)}/>);
