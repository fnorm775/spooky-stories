import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,interpolate as ip,Easing,random} from 'remotion';
import ep from '../episode/episode.json';import tl from '../episode/tl.json';
export const THEMES={
 teal:{night:'#0a1317',sky:'#1c343b',sky2:'#3a5d62',top:'#071014',sea0:'#1b3a42',sea1:'#142c33',sea:'#10242a',sea2:'#0b1a1f',rock:'#060c0e',bone:'#ece4d0',amber:'#f3ab3c',lamp:'#ffd58a',mid:'#2c4f57',red:'#b8412c',room:'#14262b'},
 oxblood:{night:'#160a0b',sky:'#3a1a1c',sky2:'#7a3a33',top:'#120708',sea0:'#46201f',sea1:'#331617',sea:'#271011',sea2:'#1a0a0b',rock:'#0d0506',bone:'#f0e2cf',amber:'#f0c060',lamp:'#ffe0a0',mid:'#5b2c2a',red:'#d5563c',room:'#2a1314'},
 moss:{night:'#0c120a',sky:'#26331f',sky2:'#5f6f45',top:'#0a0f08',sea0:'#2c3c25',sea1:'#212e1c',sea:'#192416',sea2:'#11190f',rock:'#080c06',bone:'#ebe6cc',amber:'#e6cf52',lamp:'#fff0a0',mid:'#3f5133',red:'#c0532e',room:'#1c2717'},
 violet:{night:'#0e0c18',sky:'#28233f',sky2:'#5a4f7c',top:'#0b0913',sea0:'#2f2a4a',sea1:'#231f39',sea:'#1a172c',sea2:'#12101f',rock:'#08070f',bone:'#e9e3ee',amber:'#8fe0d0',lamp:'#c8fff2',mid:'#443c66',red:'#d2527a',room:'#1e1a31'}
};
export const C=THEMES[ep.theme]||THEMES.teal;
export const SERIF='"Crimson Text",serif';
export const cl={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
export const out=Easing.bezier(.16,1,.3,1);
export const F=(f,a,b,x,y,e=out)=>ip(f,[a,b],[x,y],{...cl,easing:e});
// frame (scene-local) at which line k of scene s starts
export const at=(s,k,d=0)=>Math.round((tl[s].lines[k].s-tl[s].start+d)*30);
export const Svg=({children,style})=><svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{position:'absolute',...style}}>{children}</svg>;
export const wave=(y,amp,len,ph,h=2000)=>{let d=`M-60 ${h}`;for(let x=-60;x<=1140;x+=20)d+=`L${x} ${(y+amp*Math.sin(x/len+ph)+amp*.45*Math.sin(x/len*2.3-ph*1.4)).toFixed(1)}`;return d+`L1140 ${h}Z`};
export const Defs=()=><defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.top}/><stop offset=".55" stopColor={C.sky}/><stop offset=".75" stopColor={C.sky2}/></linearGradient>
 <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C.lamp} stopOpacity=".85"/><stop offset="1" stopColor={C.lamp} stopOpacity="0"/></linearGradient>
 <radialGradient id="glow"><stop offset="0" stopColor={C.lamp} stopOpacity=".95"/><stop offset=".25" stopColor={C.amber} stopOpacity=".45"/><stop offset="1" stopColor={C.amber} stopOpacity="0"/></radialGradient>
 <linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.room}/><stop offset="1" stopColor={C.night}/></linearGradient>
</defs>;
export const Rain=({n=90,o=.28,slant=.28})=>{const f=useCurrentFrame();return <g stroke={C.bone} strokeOpacity={o} strokeWidth="2">{Array.from({length:n},(_,i)=>{const sp=38+random('s'+i)*26,l=34+random('l'+i)*50;const y=((random('y'+i)*2200+f*sp)%2200)-140;const x=(random('x'+i)*1500-y*slant+300);return <line key={i} x1={x} y1={y} x2={x-l*slant} y2={y+l}/>})}</g>};
export const Sea=({y=1180,f,k=1})=><g><path d={wave(y,16*k,120,f/26)} fill={C.sea0}/><path d={wave(y+50,22*k,150,-f/22+1)} fill={C.sea1}/><path d={wave(y+125,28*k,190,f/19+2)} fill={C.sea}/><path d={wave(y+230,34*k,230,-f/17)} fill={C.sea2}/></g>;
export const Tower=({x,y,s=1,light=1,ang=null})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {ang!==null&&<g opacity={light}>{[0,180].map(a=>{const q=(ang+a)*Math.PI/180,c=Math.cos(q);const L=1100*Math.abs(c)+40;return <g key={a} transform={`translate(0 -218) scale(${c<0?-1:1} 1)`} opacity={.25+.75*Math.abs(c)}><polygon points={`0,-7 ${L},${-95*Math.abs(c)-10} ${L},${70*Math.abs(c)+10} 0,7`} fill="url(#beam)"/></g>})}</g>}
 <path d="M-120 0V-46L-96 -66H-34V0Z" fill="#c9c3b1"/><path d="M34 0V-40H104L118 -28V0Z" fill="#a9a594"/>
 <rect x="-100" y="-36" width="16" height="18" fill="#101d21"/><rect x="-66" y="-36" width="16" height="18" fill="#101d21"/><rect x="62" y="-28" width="14" height="16" fill="#101d21"/>
 <path d="M-30 0L-21 -190H21L30 0Z" fill={C.bone}/><path d="M4 0L3 -190H21L30 0Z" fill="#8d9088" opacity=".55"/>
 <rect x="-5" y="-140" width="10" height="16" fill="#101d21"/><rect x="-5" y="-80" width="10" height="16" fill="#101d21"/>
 <rect x="-30" y="-200" width="60" height="10" fill="#3c4c4e"/><rect x="-17" y="-234" width="34" height="34" fill={light>.05?C.lamp:'#17282c'} /><path d="M-17 -234v34M-6 -234v34M6 -234v34M17 -234v34" stroke="#26363a" strokeWidth="3"/><path d="M-22 -234Q0 -262 22 -234Z" fill="#26363a"/>
 <circle cx="0" cy="-217" r="190" fill="url(#glow)" opacity={light}/></g>;
export const Isle=({dy=0})=><g transform={`translate(0 ${dy})`}><path d="M90 1240L140 1120 196 1090 214 1004 288 962 330 900 420 872 500 850 640 846 720 874 788 884 836 950 902 984 926 1082 986 1130 1020 1240Z" fill={C.rock}/><path d="M214 1004L288 962 330 900 420 872 500 850 640 846 720 874 640 868 510 876 430 906 372 930 330 1000 280 1030Z" fill="#1b2b2c"/><path d="M836 950L800 1010 830 1090 800 1180M500 900L480 1000 520 1080 490 1190M330 1010L350 1100 320 1180" stroke="#172426" strokeWidth="7" fill="none"/></g>;
export const Tag=({children,y=300,o=1,size=54,c=C.bone})=><div style={{position:'absolute',top:y,width:1080,textAlign:'center',fontFamily:SERIF,fontWeight:600,fontSize:size,color:c,opacity:o,letterSpacing:1}}>{children}</div>;
export const Push=({children,a=1,b=1.09,d,ox='50%',oy='45%'})=>{const f=useCurrentFrame();return <AbsoluteFill style={{scale:String(ip(f,[0,d],[a,b])),transformOrigin:`${ox} ${oy}`}}>{children}</AbsoluteFill>};

const chunks=tl.flatMap(s=>s.lines.flatMap(l=>{const w=l.t.split(' ');const cs=[];let c=[];w.forEach((x,i)=>{c.push(x);const t=c.join(' ');if((/[,.?]$/.test(x)&&t.length>13)||t.length>=30){cs.push(t);c=[]}});if(c.length){if(cs.length&&c.join(' ').length<9)cs[cs.length-1]+=' '+c.join(' ');else cs.push(c.join(' '))}const T=cs.reduce((a,b)=>a+b.length,0);let p=l.s;return cs.map((t,i)=>{const e=p+(l.e-l.s)*t.length/T;const r={t,s:p,e:i===cs.length-1?l.e+.12:e};p=e;return r})}));
const HOT=new Set((ep.hot||[]).map(w=>w.toLowerCase()));const isHot=w=>HOT.has(w.toLowerCase().replace(/[^a-z0-9'-]/g,''));
export const Caps=()=>{const f=useCurrentFrame(),t=f/30;const c=chunks.find(c=>t>=c.s-.04&&t<c.e);if(!c)return null;const q=Math.round(c.s*30);return <div style={{position:'absolute',left:90,right:90,top:1270,textAlign:'center',fontFamily:SERIF,fontWeight:600,fontSize:86,lineHeight:1.04,color:C.bone,textShadow:'0 4px 18px #000c,0 0 4px #000',textWrap:'balance',opacity:F(f,q-1,q+4,0,1),translate:`0px ${F(f,q-1,q+6,14,0)}px`}}>{c.t.split(' ').map((w,i)=><span key={i} style={{color:isHot(w)?C.amber:undefined}}>{w} </span>)}</div>};
export const Grain=()=>{const f=useCurrentFrame();const k=Math.floor(f/2);return <AbsoluteFill style={{backgroundImage:`url(${staticFile('grain.png')})`,backgroundPosition:`${random('g'+k)*600}px ${random('h'+k)*600}px`,opacity:.1,mixBlendMode:'overlay'}}/>};
