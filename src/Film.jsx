import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile} from 'remotion';
import {C,Caps,Grain} from './kit';import {SCENES} from '../episode/Scenes';import tl from '../episode/tl.json';
export const Film=()=><AbsoluteFill style={{background:C.night}}><Audio src={staticFile('mix.wav')}/>{SCENES.map((S,i)=>{const a=Math.round(tl[i].start*30),b=Math.round(tl[i].end*30);return <Sequence key={i} from={a} durationInFrames={b-a}><S d={b-a}/></Sequence>})}<AbsoluteFill style={{background:`linear-gradient(#0000 58%,${C.night}cc 78%,${C.night})`}}/><AbsoluteFill style={{boxShadow:'inset 0 0 260px #000b'}}/><Grain/><Caps/></AbsoluteFill>;
