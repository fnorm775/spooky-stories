"""episode/episode.json -> public/vo.wav + episode/tl.json (line timings, seconds)."""
import sherpa_onnx, soundfile as sf, numpy as np, json, sys, os, re, subprocess
ep=json.load(open('episode/episode.json')); d=os.environ.get('VOICE_DIR','.voice/kokoro-multi-lang-v1_0')+'/'
base=open(d+'lexicon-gb-en.txt',encoding='utf8').read()
known={l.split(' ',1)[0] for l in base.split('\n') if l}
say={k.lower():v for k,v in ep.get('say',{}).items()}
words={w.lower().strip("'") for s in ep['scenes'] for l in s for w in re.findall(r"[A-Za-z']+",l)}
missing=sorted(w for w in words if w not in known and w not in say)
if missing: sys.exit('STOP: the voice would silently skip these words. Add them to "say" in episode.json: '+', '.join(missing))
lex='/tmp/lexicon.txt'; open(lex,'w',encoding='utf8').write(''.join(f'{k} {v}\n' for k,v in say.items())+'\n'.join(l for l in base.split('\n') if l.split(' ',1)[0] not in say))
t=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=d+'model.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data',dict_dir=d+'dict',lexicon=lex),num_threads=2)))
SR=24000;pos=int(.35*SR);out=[np.zeros(pos)];tl=[]
for s in ep['scenes']:
  sc={'start':pos/SR if tl else 0,'lines':[]}
  for x in s:
    a=np.array(t.generate(x,sid=ep.get('voice',26),speed=ep.get('speed',.95)).samples); nz=np.where(abs(a)>.01)[0]; a=a[max(0,nz[0]-600):nz[-1]+1800]
    sc['lines'].append({'t':x,'s':pos/SR,'e':(pos+len(a))/SR}); out.append(a); pos+=len(a); g=int(.32*SR); out.append(np.zeros(g)); pos+=g
  g=int(.35*SR); out.append(np.zeros(g)); pos+=g; sc['end']=pos/SR; tl.append(sc)
g=int(1.6*SR); out.append(np.zeros(g)); pos+=g; tl[-1]['end']=pos/SR
a=np.concatenate(out); sf.write('public/vo.wav',a/abs(a).max()*.85,SR); json.dump(tl,open('episode/tl.json','w'),indent=1)
print('length %.1fs'%tl[-1]['end'])
for i,s in enumerate(tl): print(i,round(s['start'],2),round(s['end'],2),[l['t'][:24] for l in s['lines']])
if tl[-1]['end']>120: sys.exit('STOP: over 2 minutes. Shorten the script.')
