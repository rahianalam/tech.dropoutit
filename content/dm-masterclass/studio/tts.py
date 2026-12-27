import json,re,sys,os,numpy as np,warnings; warnings.filterwarnings('ignore')
from concurrent.futures import ProcessPoolExecutor
from lesson import S,W
def strip(t): return t.replace('{}','')
def init():
    global K,G
    import onnxruntime as ort
    o=ort.SessionOptions(); o.intra_op_num_threads=1
    from kokoro_onnx import Kokoro
    from g2p import G as g; G=g
    K=Kokoro.from_session(ort.InferenceSession('tts/kokoro-v1.0.onnx',o),'tts/voices-v1.0.bin')
from lesson import spoken as fix
OV={'tɹˌatəɹˈiːə ɛsˈɛmpɪˌQ':'tɹˌatəɹˈiːə ɛzˈɛmpiːˌQ'}
# words the pronunciation dictionary does not know
SAY={'phpMyAdmin':'P.H.P. My Admin','Yoast':'[Yoast](/jˈQst/)','Lockdown':'Lock-down','Squarespace':'[Squarespace](/skwˈɛːspˌAs/)','WordPress':'[WordPress](/wˈɜːdpɹˌɛs/)','WooCommerce':'[WooCommerce](/wˈuːkˌɒmɜːs/)','ROAS':'[ROAS](/ɹˈQæz/)','Semrush':'[Semrush](/sˈɛmɹʌʃ/)','Ahrefs':'[Ahrefs](/ˈAʧɹˌɛfs/)','Similarweb':'[Similarweb](/sˈɪmɪləwˌɛb/)','SWOT':'[SWOT](/swˈɒt/)','TOFU':'[TOFU](/tˈQfˌuː/)','MOFU':'[MOFU](/mˈQfˌuː/)','BOFU':'[BOFU](/bˈQfˌuː/)','TechZone':'Tech Zone','Retargeting':'[Retargeting](/ɹˌiːtˈɑːɡɪtɪŋ/)','KPIs':'[KPIs](/kˌApˌiːˈIz/)','KPI':'[KPI](/kˌApˌiːˈI/)'}
def ph(t):
    t=fix(t)
    for a,b in SAY.items(): t=re.sub(r'\b'+a+r'\b',b,t)
    p=G(t)[0]
    for a,b in OV.items(): p=p.replace(a,b)
    return p
def job(a):
    i,j,t=a; p=ph(strip(t)); w,sr=K.create(p,voice=VOICE,speed=0.90,lang='en-gb',is_phonemes=True)
    import soundfile as sf
    # trim silence
    e=np.abs(w)>0.006; ix=np.where(e)[0]; w=w[max(0,ix[0]-600):ix[-1]+1500]
    sf.write(W+f'wav/{i:02d}_{j}.wav',w,sr)
    parts=t.split('{}'); cues=[]; acc=''
    for q in parts[:-1]:
        acc+=q; cues.append(len(ph(acc))/max(1,len(p)) if acc.strip() else 0)
    return i,j,len(w)/sr,cues,p
VOICE=os.environ.get('VOICE','bm_george')
if __name__=='__main__':
    jobs=[(i,j,t) for i,(_,_,L) in enumerate(S) for j,t in enumerate(L)]; ONLY=os.environ.get('ONLY')
    old={(r[0],r[1]):r for r in (json.load(open(W+'tts.json')) if os.path.exists(W+'tts.json') else [])}
    jobs=[x for x in jobs if not ONLY or f'{x[0]}_{x[1]}' in ONLY.split(',')]
    with ProcessPoolExecutor(4,initializer=init) as ex: [old.__setitem__((r[0],r[1]),r) for r in ex.map(job,jobs)]; R=[old[k] for k in sorted(old)]
    json.dump(R,open(W+'tts.json','w'))
    d={}
    for i,j,l,_,_ in R: d.setdefault(S[i][0],[0,0]); d[S[i][0]][0]+=l; d[S[i][0]][1]+=1
    print({k:(round(v[0],1),v[1]) for k,v in d.items()},sum(v[0] for v in d.values()),sum(len(strip(t).split()) for *_,L in S for t in L))
