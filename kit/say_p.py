"""say.py <project> [--cast A|B|C] : speaks script.json with the AI character voices (no recording) -> voice.wav + timing.json
Each line may have "mood": normal, happy, worried, panic, scream, whisper (Tinku) / calm, sweet, shocked, firm (Ma).
"spell" in script.json changes how a word is spoken: {"spell":{"dosa":"doh-sa"}}. The captions keep the normal spelling."""
import sys,json,re,subprocess,os,argparse,logging
import numpy as np,soundfile as sf
logging.disable(logging.WARNING)
p=argparse.ArgumentParser();p.add_argument('proj');p.add_argument('--cast');a=p.parse_args();HERE='/mnt/skills/plugins/what-if-indian-videos'
C=json.load(open(HERE+'/voices/cast.json'));cast=C["casts"][a.cast or C["use"]];cast["P"]={"voice":{"bm_george":0.5,"hm_omega":0.5},"hz":132,"speed":1.0,"range":1.55,"head":0.9};cast["N"]={"voice":{"af_sky":0.55,"hf_beta":0.45},"hz":335,"speed":1.1,"range":2.3,"head":1.14};cast["K"]={"voice":{"af_bella":0.55,"af_heart":0.45},"hz":300,"speed":1.12,"range":2.1,"head":1.06};H=os.path.expanduser('~/.whatif/');os.chdir(a.proj);S=json.load(open('script.json'));sr=48000
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder,Config
K=Kokoro(H+'kokoro.onnx',H+'kokoro-voices.bin')
def style(v): # one voice name, or a blend {"hf_beta":0.6,"hm_psi":0.4}
    return v if isinstance(v,str) else sum(K.get_voice_style(n)*w for n,w in v.items()).astype('float32')
def toon(x,r,c,mood,pi): # cartoon dubbing: new pitch, wider ups and downs, smaller or bigger "head", lifted endings
    import pyworld as pw
    from scipy.ndimage import gaussian_filter1d
    x=x.astype('float64');f,t=pw.harvest(x,r,f0_floor=70,f0_ceil=500,frame_period=5);sp=pw.cheaptrick(x,f,t,r);ap=pw.d4c(x,f,t,r);v=f>0
    if v.sum()<5:return x.astype('float32')
    lf=np.log2(np.interp(np.arange(len(f)),np.where(v)[0],f[v]));mid=np.median(lf[v]);g=gaussian_filter1d(lf-mid,3)*c.get('range',1.5)*{'calm':.8,'whisper':.7,'panic':1.15,'shocked':1.2}.get(mood,1)
    n=len(f);u=np.linspace(0,1,n);end=np.clip((u-.72)/.28,0,1)
    lift={'panic':.28,'worried':.2,'shocked':.3,'happy':.18,'sweet':.12,'scream':.15}.get(mood,0);g=g+lift*end+(.10*np.sin(np.pi*u) if mood in('happy','sweet') else 0)
    if mood in('panic','scream'):g=g+.035*np.sin(2*np.pi*6.5*np.arange(n)*.005)   # a nervous wobble
    F=np.where(v,np.clip(c['hz']*pi*2**np.clip(g,-.75,.85),80,640),0);k=sp.shape[1];w=np.arange(k)/c.get('head',1.0);i0=np.clip(w.astype(int),0,k-2);fr=np.clip(w-i0,0,1);L=np.log(sp+1e-16);sp2=np.exp(L[:,i0]*(1-fr)+L[:,i0+1]*fr);ap2=np.clip(ap[:,i0]*(1-fr)+ap[:,i0+1]*fr,1e-6,1)
    if c.get('rasp'):ap2=np.clip(ap2+c['rasp'],1e-6,1)
    return pw.synthesize(F,np.ascontiguousarray(sp2),np.ascontiguousarray(ap2),r,5).astype('float32')[:len(x)]
SP={'rotis':'rotees','roti':'rotee','papad':'pahpud','aiyo':'eye-yo','tinku':'tinkoo','ma':'mah','dosa':'doh-sa','idli':'idlee','chai':'chye','beta':'bay-tah','paneer':'puh-neer','chappal':'chuppul','samosa':'suh-moh-sa','biryani':'biryaanee'};SP.update(S.get('spell',{}))
# speed, pitch, loudness, silence after
MOOD={'normal':(1,1,1),'happy':(1.06,1.05,1),'worried':(1.04,1.04,1),'panic':(1.16,1.12,1.1),'scream':(.92,1.22,1.2),'whisper':(.95,.97,.8),'calm':(.86,.95,.95),'sweet':(.92,1.05,1),'shocked':(1.02,1.1,1.08),'firm':(.95,.93,1.08)}
hasrb='rubberband' in subprocess.run(['ffmpeg','-hide_banner','-filters'],capture_output=True,text=True).stdout
d=Decoder(Config(samprate=16000,lm=None,beam=1e-80,wbeam=1e-60,pbeam=1e-80))
for _w,_p in {'rotis':'R OW T IY Z','roti':'R OW T IY','papad':'P AA P AH D','aiyo':'AY Y OW','yummy':'Y AH M IY','ma':'M AA','maaa':'M AA','tinku':'T IH NG K UW',**{k.lower():v for k,v in S.get('say',{}).items()}}.items():
    if d.lookup_word(_w) is None:d.add_word(_w,_p,True)
def f0(x,r):
    v=[]
    for k in range(0,len(x)-int(.04*r),int(.02*r)):
        y=x[k:k+int(.04*r)]-x[k:k+int(.04*r)].mean()
        if y.std()<.3*x.std():continue
        F=np.fft.rfft(y,2*len(y));c=np.fft.irfft(F*np.conj(F))[:len(y)];lo,hi=r//480,r//80;j=lo+np.argmax(c[lo:hi])
        if c[j]>.5*c[0]:v.append(r/j)
    return float(np.median(v)) if len(v)>3 else 0
norm=lambda w:re.sub(r"[^a-z']",'',w.lower().replace('’',"'"))
out=[];segs=[];words=[];t=0.
for i,l in enumerate(S['lines']):
    w=l['who'];c=cast[w];sp,pi,lo=MOOD[l.get('mood','normal' if w=='T' else 'calm')];text=re.sub(r'\[.*?\]\s*','',l['text'])
    spoken=re.sub(r"[A-Za-z'’]+",lambda m:SP.get(m[0].lower(),m[0].lower() if m[0].isupper() and len(m[0])>1 else m[0]),text)
    x,r=K.create(spoken,voice=style(c['voice']),speed=c['speed']*sp*l.get('speed',1),lang='en-gb');x=x.astype('float32');z=np.where(np.abs(x)>.012)[0];x=x[max(0,z[0]-int(.02*r)):z[-1]+int(.05*r)]
    base=f0(x,r);q=float(np.clip(c['hz']*pi/base if base else 1,.7,1.9));sf.write('_t.wav',x,r);subprocess.run(['ffmpeg','-loglevel','error','-y','-i','_t.wav','-af','adelay=150,apad=pad_dur=0.4','-ar','16000','_v.wav'],check=True);b=sf.read('_v.wav',dtype='int16')[0]
    if 'head' in c:
        x=toon(x,r,c,l.get('mood',''),pi);sf.write('_t.wav',x,r);q=1.0
    f='anull' if 'head' in c else (f"rubberband=pitch={q:.3f}:formant={c.get('formant','shifted')}" if hasrb else f'asetrate={int(r*q)},aresample={r},atempo={1/q:.5f}')
    f+=',highpass=f=90,acompressor=threshold=-22dB:ratio=3:attack=5:release=90,equalizer=f=3000:t=q:w=1:g=2'
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','_t.wav','-af',f+',apad=pad_dur=0.05','-ar',str(sr),'-ac','1','_u.wav'],check=True);y,_=sf.read('_u.wav');z=np.where(np.abs(y)>.01)[0];y=y[max(0,z[0]-int(.02*sr)):z[-1]+int(.04*sr)]
    n=int(.005*sr);y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n);ac=y[np.abs(y)>np.abs(y).max()*.08];y=np.tanh(y*(.17*lo*l.get('loud',1)/np.sqrt((ac**2).mean()))*1.1)/1.1;D=len(y)/sr
    # word times inside the line
    ws=[v for v in text.replace('-',' ').split() if norm(v)];wt=None
    if all(d.lookup_word(norm(v)) for v in ws):
        try:
            d.set_align_text(' '.join(norm(v) for v in ws));d.start_utt();d.process_raw(b.tobytes(),full_utt=True);d.end_utt();g=[s for s in d.seg() if s.word[0] not in '<['] if d.hyp() else []
            if len(g)==len(ws):wt=[(max(0,s.start_frame/100-.15),min(D,max(.05,s.end_frame/100-.14))) for s in g]
        except Exception as e:print('timing estimated:',e)
    if not wt:
        print('line',i,'word times estimated')
        le=np.cumsum([0]+[len(norm(v))+2+(3 if v[-1] in ',.!?' else 0) for v in ws]);wt=[(D*le[k]/le[-1],D*le[k+1]/le[-1]) for k in range(len(ws))]
    segs.append(dict(who=w,t0=round(t,3),t1=round(t+D,3),text=text));words+=[[v,round(t+s,3),round(t+e,3),i] for v,(s,e) in zip(ws,wt)]
    g=l.get('gap',.15) if i<len(S['lines'])-1 else S.get('tail',1.7);out+=[y,np.zeros(int(g*sr))];t+=D+int(g*sr)/sr
v=np.concatenate(out);sf.write('voice.wav',v,sr);fps=30
env=np.array([np.sqrt((v[int(k/fps*sr):int((k+1.3)/fps*sr)]**2).mean()+1e-12) for k in range(int(len(v)/sr*fps))]);lv=np.full(len(env),np.percentile(env,95))
for s in segs:
    q,w=int(s['t0']*fps),min(len(env),int(s['t1']*fps)+1);lv[q:w]=np.percentile(env[q:w],90)
json.dump(dict(segs=segs,words=words,env=[round(float(min(1,max(0,(e/l-.1)/.8))),3) for e,l in zip(env,lv)],dur=round(len(v)/sr,3)),open('timing.json','w'))
for f in('_t.wav','_u.wav','_v.wav'):os.remove(f)
print(f'voice.wav {len(v)/sr:.2f} s')
for i,s in enumerate(segs):print(i,s['who'],s['t0'],s['t1'],' '.join(f'{w[0]}@{w[1]}' for w in words if w[3]==i))
