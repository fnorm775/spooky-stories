// node render.mjs stills [frames]  -> sheet.jpg of preview frames;   node render.mjs film -> raw.mp4
import {bundle} from '@remotion/bundler';import {selectComposition,renderStill,renderMedia} from '@remotion/renderer';import fs from 'fs';import path from 'path';import {execFileSync} from 'child_process';
const o={browserExecutable:process.env.CHROME||'/usr/bin/google-chrome',chromeMode:'chrome-for-testing'};
const u=await bundle({entryPoint:'src/index.jsx',outDir:path.resolve('.bundle')});const c=await selectComposition({serveUrl:u,id:'Short',...o});
if(process.argv[2]==='stills'){const tl=JSON.parse(fs.readFileSync('episode/tl.json'));const fr=process.argv[3]?process.argv[3].split(',').map(Number):tl.flatMap(s=>s.lines.map(l=>Math.round((l.s+(l.e-l.s)*.8)*30)));
 fs.rmSync('.stills',{recursive:true,force:true});fs.mkdirSync('.stills');for(const f of fr)await renderStill({composition:c,serveUrl:u,output:`.stills/${String(f).padStart(5,'0')}.jpeg`,frame:f,imageFormat:'jpeg',...o});
 const cols=Math.min(6,fr.length);execFileSync('ffmpeg',['-v','error','-y','-pattern_type','glob','-i','.stills/*.jpeg','-vf',`scale=330:-1,tile=${cols}x${Math.ceil(fr.length/cols)}`,'-frames:v','1','sheet.jpg']);console.log('sheet.jpg',fr.join());}
else{let last=0;await renderMedia({composition:c,serveUrl:u,codec:'h264',crf:19,x264Preset:'veryfast',imageFormat:'jpeg',jpegQuality:92,concurrency:2,outputLocation:'raw.mp4',...o,onProgress:({renderedFrames:r})=>{if(r-last>=300){last=r;console.log(r)}}});console.log('DONE',c.durationInFrames);}
