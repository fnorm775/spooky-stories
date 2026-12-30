"""Wind/drone bed + cues from episode.json ("cues": [scene, line, name, optional delay]) + narration -> public/mix.wav"""
import numpy as np, soundfile as sf, json, zlib
from scipy.signal import butter,sosfilt,resample_poly
ep=json.load(open('episode/episode.json')); tl=json.load(open('episode/tl.json')); D=tl[-1]['end']; SR=48000; n=int(D*SR); t=np.arange(n)/SR; r=np.random.default_rng(zlib.crc32(ep['slug'].encode()))
bp=lambda x,a,b: sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x); nm=lambda x:x/np.abs(x).max(); st=lambda f: np.stack([f(),f()],1)
T=lambda s: np.arange(int(s*SR))/SR
wind=st(lambda: bp(r.standard_normal(n),180,700)); wind*=(0.5+.3*np.sin(2*np.pi*t/7.3)+.2*np.sin(2*np.pi*t/3.1+1))[:,None]
sea=st(lambda: bp(r.standard_normal(n),50,260)); sea*=(0.55+.45*np.sin(2*np.pi*t/9)**2)[:,None]
k=2**(r.integers(-3,4)/12); dr=np.zeros((n,2))
for f,a in [(55,1),(82.4,.5),(110,.35),(130.8,.22),(164.8,.12)]:
  for c,dt in((0,-.15),(1,.15)): dr[:,c]+=a*np.sin(2*np.pi*(f*k+dt)*t+r.random()*6)*(0.75+.25*np.sin(2*np.pi*t/(11+f/20)))
mix=.10*nm(wind)+.13*nm(sea)*ep.get('sea',1)+.12*nm(dr)
def hit(l,f): q=T(l); return np.sin(2*np.pi*(f*q-9*q*q*(q<1)))*np.exp(-3.2*q)
def horn(): q=T(1.7); return np.minimum(1,q/.15)*np.minimum(1,(1.7-q)/.5)*sum(np.sin(2*np.pi*98*j*q)/j for j in range(1,6))/2
def swell(l): q=T(l+1); return nm(bp(r.standard_normal(len(q)),60,1400))*np.where(q<l*.75,(q/(l*.75))**2.5,np.exp(-2*(q-l*.75)))
def bell(): q=T(4); return sum(a*np.sin(2*np.pi*f*q)*np.exp(-q*d) for f,a,d in((220,1,1),(440,.6,1.4),(523,.5,1.7),(660,.3,2.2),(880,.25,3)))/2
def knock(): return np.concatenate([np.pad(hit(.25,130)*np.exp(-14*T(.25)),(0,int(.12*SR))) for _ in range(3)])
for c in ep.get('cues',[]):
  s,l,name=c[:3]; at=tl[s]['lines'][l]['s']+(c[3] if len(c)>3 else 0)
  x,g={'boom':lambda:(hit(2.2,49),.32),'thud':lambda:(hit(1.2,75),.3),'horn':lambda:(horn(),.055),'hiss':lambda:(bp(r.standard_normal(int(1.3*SR)),900,3500)*np.exp(-2.5*T(1.3)),.05),'bell':lambda:(bell(),.10),'knock':lambda:(knock(),.35),'swell':lambda:(swell(tl[s]['end']-at),.34)}[name]()
  i=int(max(0,at)*SR); x=x[:max(0,n-i)]; mix[i:i+len(x)]+=(g*x)[:,None]
v,_=sf.read('public/vo.wav'); v=resample_poly(v,2,1)[:n]; v=np.pad(v,(0,n-len(v)))
env=np.minimum(1,np.minimum(t/.4,(D-t)/1.2)); sf.write('public/mix.wav',nm(mix*env[:,None]*.9+v[:,None]*.95)*.92,SR)
