import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
from lesson import W
T=json.load(open(W+'timeline.json')); sr=48000; D=T['T']; N=int(D*sr); rng=np.random.default_rng(4)
beat=60/80; bar=4*beat; f=lambda m:440*2**((m-69)/12)
prog=[[50,57,61,66,69],[47,54,57,62,66],[43,50,54,59,62],[45,52,57,59,64],[50,57,61,66,69],[42,49,57,61,64],[43,50,59,62,66],[45,52,57,61,64]]
L=int(bar*8*sr); t=np.arange(L+int(bar*sr))/sr
def loop(arp,seed):
    r=np.random.default_rng(seed); o=np.zeros((L+int(bar*sr),2),'float32')
    for b,ch in enumerate(prog):
        s=int(b*bar*sr); n=int((bar+1.6)*sr); n=min(n,len(o)-s); tt=np.arange(n)/sr
        env=np.minimum(1,tt/1.1)*np.minimum(1,np.maximum(0,(bar+1.6-tt)/1.6))
        for k,m in enumerate(ch):
            for det,pan in((-.06,.3),(.06,.7)):
                w=np.zeros(n)
                for h,a in((1,1),(2,.32),(3,.13),(4,.05)): w+=a*np.sin(2*np.pi*f(m+det)*h*tt+r.random()*6)
                w*=env*(.055 if k else .085)*(1+.12*np.sin(2*np.pi*.23*tt+k)); o[s:s+n,0]+=w*(1-pan); o[s:s+n,1]+=w*pan
        if arp:
            for e in range(8):
                if e%8 in arp:
                    m=ch[1+(e*2+b)%4]+12; s2=s+int(e*beat/2*sr); n2=min(int(1.6*sr),len(o)-s2); q=np.arange(n2)/sr
                    w=(np.sin(2*np.pi*f(m)*q)+.35*np.sin(4*np.pi*f(m)*q)*np.exp(-q*7))*np.exp(-q*3.6)*np.minimum(1,q/.006)*.075; p=.35+.3*(e%2); o[s2:s2+n2,0]+=w*(1-p); o[s2:s2+n2,1]+=w*p
    x=o[:L].copy(); x[:len(o)-L]+=o[L:]; return x
A=[loop((0,3,6),1),loop((0,2,3,5,6),2),loop((),3)]
ir=np.exp(-np.arange(int(1.8*sr))/sr*3.2)[:,None]*rng.normal(size=(int(1.8*sr),2))*.012
A=[(a+fftconvolve(np.vstack([a,a]),ir,axes=0)[L:2*L]).astype('float32') for a in A]
m=np.zeros((N,2),'float32'); k=0;i=0
order=[1,0,2,0,0,2,0,2]
while i<N: a=A[order[k%len(order)]] if i else A[1]; n=min(L,N-i); m[i:i+n]=a[:n]; i+=n; k+=1
m=sosfilt(butter(2,[70,6500],'band',fs=sr,output='sos'),m,axis=0).astype('float32'); m/=np.sqrt((m[:60*sr]**2).mean())
# gain: louder without voice
v,vs=sf.read(W+'voice.wav',dtype='float32'); hop=vs//50; e=np.array([np.abs(v[j:j+hop]).max() for j in range(0,len(v)-hop,hop)])>.02
g=np.zeros(len(e)); act=np.convolve(e,np.ones(80),'same')>0
db=np.where(act,-35.5,-24.5); y=db[0]
for j in range(len(db)): c=.05 if db[j]<y else .02; y+=c*(db[j]-y); g[j]=y
G=np.interp(np.arange(N)/sr,np.arange(len(g))/50,g); m*=(10**(G/20))[:,None].astype('float32')
fi=int(1.2*sr); m[:fi]*=np.linspace(0,1,fi)[:,None]; fo=int(5*sr); m[-fo:]*=(np.linspace(1,0,fo)**1.5)[:,None]
for c in T['cards']: # soft whoosh
    n=int(1.3*sr); q=np.arange(n)/sr; w=sosfilt(butter(2,[300,2600],'band',fs=sr,output='sos'),rng.normal(size=(n,2)),axis=0)*(np.sin(np.pi*q/1.3)**3)[:,None]*.028; s=int((c[0]-.15)*sr); m[s:s+n]+=w
sf.write(W+'music.wav',m,sr)
